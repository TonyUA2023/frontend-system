// src/pages/DocumentosPage.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import { IDocumento, EstadoAnalisis } from '../types';

const DocumentosPage: React.FC = () => {
    const [documentos, setDocumentos] = useState<IDocumento[]>([]);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState('');
    const navigate = useNavigate();
    
    // Obtener la lista de documentos del usuario
    const fetchDocumentos = async () => {
        try {
            // GET /api/documentos
            const response = await axiosInstance.get('/documentos'); 
            setDocumentos(response.data);
        } catch (error) {
            console.error('Error al cargar documentos:', error);
            // Si hay error (ej: 401), el interceptor redirigirá al login.
        }
    };

    useEffect(() => {
        fetchDocumentos();
    }, []);

    // Manejar la selección del archivo
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files) {
            setSelectedFile(event.target.files[0]);
        }
    };

    // Subir el documento al backend
    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedFile) return;

        setUploading(true);
        setMessage('');

        const formData = new FormData();
        // El nombre de campo 'documento' debe coincidir con el usado en Multer (upload.single('documento'))
        formData.append('documento', selectedFile); 

        try {
            // POST /api/documentos
            const response = await axiosInstance.post('/documentos', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data', // Importante para la subida de archivos
                },
            });

            setMessage(`✅ ${response.data.message}`);
            setSelectedFile(null); // Limpiar input
            fetchDocumentos(); // Recargar lista

            // Opcional: Simular el inicio del análisis inmediatamente
            await iniciarAnalisis(response.data.documento.documento_id);

        } catch (error) {
            console.error(error);
            setMessage(`❌ Error al subir: ${error.message}`);
        } finally {
            setUploading(false);
        }
    };
    
    // Simular la llamada al endpoint de inicio de análisis (POST /api/analisis/iniciar)
    const iniciarAnalisis = async (documento_id: number) => {
        try {
            // En un proyecto real, se cambiaría el estado a 'en_proceso' aquí.
            await axiosInstance.post('/analisis/iniciar', { 
                documento_id: documento_id,
                version_motor_ia: 'v1.5'
            });
        } catch (error) {
            console.error('Error al iniciar análisis:', error);
        }
    }

    const goToReporte = (reporteId: number) => {
        navigate(`/reporte/${reporteId}`);
    };

    const getEstadoStyle = (estado: EstadoAnalisis) => {
        switch (estado) {
            case 'completado': return { color: 'green', fontWeight: 'bold' };
            case 'en_proceso': return { color: 'orange' };
            case 'error': return { color: 'red', fontWeight: 'bold' };
            default: return { color: 'gray' };
        }
    }

    return (
        <div style={{ padding: '20px' }}>
            <h1 style={{ borderBottom: '2px solid #333', paddingBottom: '10px' }}>Gestión de Documentos</h1>
            
            {/* Formulario de Subida */}
            <div style={{ marginBottom: '30px', border: '1px solid #ddd', padding: '20px' }}>
                <h3>Subir Nuevo Documento</h3>
                <form onSubmit={handleUpload}>
                    <input type="file" onChange={handleFileChange} required disabled={uploading} />
                    <button type="submit" disabled={!selectedFile || uploading} style={{ marginLeft: '10px' }}>
                        {uploading ? 'Subiendo...' : 'Subir y Analizar'}
                    </button>
                    {message && <p>{message}</p>}
                </form>
            </div>
            
            {/* Listado de Documentos */}
            <h3 style={{ marginTop: '30px' }}>Mis Documentos ({documentos.length})</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        <th style={{ border: '1px solid #ccc', padding: '8px' }}>Archivo</th>
                        <th style={{ border: '1px solid #ccc', padding: '8px' }}>Subida</th>
                        <th style={{ border: '1px solid #ccc', padding: '8px' }}>Estado</th>
                        <th style={{ border: '1px solid #ccc', padding: '8px' }}>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {documentos.map((doc) => (
                        <tr key={doc.documento_id}>
                            <td style={{ border: '1px solid #ccc', padding: '8px' }}>{doc.nombre_archivo}</td>
                            <td style={{ border: '1px solid #ccc', padding: '8px' }}>{new Date(doc.fecha_subida).toLocaleDateString()}</td>
                            <td style={{ border: '1px solid #ccc', padding: '8px' }}><span style={getEstadoStyle(doc.estado)}>{doc.estado.toUpperCase()}</span></td>
                            <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                                {doc.estado === 'completado' ? (
                                    // Nota: Necesitarías un endpoint en el backend para mapear Documento ID a Reporte ID
                                    // Por simplicidad, asumiremos que el ID del Reporte es el mismo que el Documento ID para esta demo.
                                    <button onClick={() => goToReporte(doc.documento_id)} style={{ padding: '5px 10px' }}>
                                        Ver Reporte
                                    </button>
                                ) : (
                                    <span>En espera...</span>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
        </div>
    );
};

export default DocumentosPage;