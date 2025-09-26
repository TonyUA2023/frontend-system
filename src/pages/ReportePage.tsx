// src/pages/ReportePage.tsx
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import { IReporte } from '../types';

const ReportePage: React.FC = () => {
    // Usamos el hook useParams para obtener el ID de la URL (/reporte/:id)
    const { id } = useParams<{ id: string }>(); 
    const reporteId = id ? parseInt(id) : null;
    
    const [reporte, setReporte] = useState<IReporte | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!reporteId) {
            setError('ID de reporte inválido.');
            setLoading(false);
            return;
        }

        const fetchReporte = async () => {
            try {
                // GET /api/analisis/reporte/:reporte_id
                const response = await axiosInstance.get(`/analisis/reporte/${reporteId}`);
                setReporte(response.data);
            } catch (err) {
                setError('No se pudo cargar el reporte o no existe.');
                console.error('Error fetching report:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchReporte();
    }, [reporteId]);

    if (loading) return <div style={{ padding: '20px' }}>Cargando reporte...</div>;
    if (error) return <div style={{ padding: '20px', color: 'red' }}>Error: {error}</div>;
    if (!reporte) return <div style={{ padding: '20px' }}>Reporte no encontrado.</div>;
    
    // Determinar color de similitud
    const similarityColor = reporte.porcentaje_similitud_total > 50 ? 'red' : reporte.porcentaje_similitud_total > 20 ? 'orange' : 'green';

    return (
        <div style={{ padding: '20px' }}>
            <h1 style={{ borderBottom: '2px solid #333', paddingBottom: '10px' }}>Reporte de Plagio #{reporte.reporte_id}</h1>
            
            {/* Resumen Ejecutivo */}
            <div style={{ marginBottom: '20px', border: '1px solid #eee', padding: '15px', borderRadius: '5px' }}>
                <h3>Resumen Ejecutivo</h3>
                <p><strong>Similitud Total: </strong> 
                    <span style={{ color: similarityColor, fontWeight: 'bold' }}>
                        {reporte.porcentaje_similitud_total}%
                    </span>
                </p>
                <p><strong>Resumen:</strong> {reporte.resumen_ejecutivo}</p>
                <p><strong>Motor IA:</strong> {reporte.version_motor_ia || 'N/A'}</p>
                <p><strong>Generado:</strong> {new Date(reporte.fecha_generacion).toLocaleDateString()}</p>
            </div>

            {/* Detalles de Coincidencias */}
            <h3>Coincidencias Encontradas ({reporte.coincidencias ? reporte.coincidencias.length : 0})</h3>
            
            {(reporte.coincidencias && reporte.coincidencias.length > 0) ? (
                reporte.coincidencias.map((coincidencia, index) => (
                    <div key={index} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '15px' }}>
                        <h4>Coincidencia {index + 1}</h4>
                        <p><strong>Similitud del Fragmento:</strong> {coincidencia.similitud}%</p>
                        <p><strong>Fragmento Original:</strong> 
                            <blockquote style={{ borderLeft: '3px solid blue', margin: '10px 0', paddingLeft: '10px', fontStyle: 'italic' }}>
                                {coincidencia.fragmento_original}
                            </blockquote>
                        </p>
                        <p><strong>Fuente Encontrada:</strong> 
                            <a href={coincidencia.fuente_url} target="_blank" rel="noopener noreferrer">
                                {coincidencia.fuente_titulo || 'Ver Fuente'}
                            </a> 
                            ({coincidencia.fuente_url})
                        </p>
                    </div>
                ))
            ) : (
                <p>No se encontraron coincidencias detalladas.</p>
            )}
        </div>
    );
};

export default ReportePage;