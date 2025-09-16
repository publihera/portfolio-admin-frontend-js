import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiRequest, API_CONFIG } from '../config/api.js';

function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjectDetail = async () => {
      try {
        const data = await apiRequest(API_CONFIG.endpoints.projects.detail(id));
        setProject(data);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProjectDetail();
  }, [id]);

  if (loading) {
    return <div>Carregando detalhes do projeto...</div>;
  }

  if (error) {
    return <div>Erro ao carregar projeto: {error}</div>;
  }

  if (!project) {
    return <div>Projeto não encontrado.</div>;
  }

  return (
    <div>
      <h1>{project.title}</h1>
      <p>{project.description}</p>
      <h2>Imagens:</h2>
      <div>
        {project.images && project.images.map((image, index) => (
          <img
            key={index}
            src={`${API_CONFIG.baseURL}${API_CONFIG.endpoints.images.serve(image.filename)}`}
            alt={image.alt_text}
            style={{ maxWidth: '100%', height: 'auto', marginBottom: '10px' }}
          />
        ))}
      </div>
      <Link to="/">Voltar para a lista de projetos</Link>
    </div>
  );
}

export default ProjectDetail;


