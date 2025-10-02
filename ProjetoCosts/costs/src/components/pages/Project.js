import styles from './Project.module.css'
import { useParams } from 'react-router-dom';
import {useState, useEffect} from 'react'
import Loading from '../layout/Loading';
import Container from '../layout/Container';
import ProjectForm from '../project/ProjectForm';
import Message from '../layout/Message';
import ServiceForm from '../service/ServiceForm';
import { parse, v4 as uuidv4 } from 'uuid';
import ServiceCard from '../service/ServiceCard';

function Project()
{
    const {id} = useParams();
    const [project, setProject] = useState([]);
    const [showProjectForm, setShowProjectForm] = useState(false);
    const [message, setMessage] = useState('');
    const [type, setType] = useState('');
    const [services, setServices] = useState([])
    const [showServiceForm, setShowServiceForm] = useState(false);


    useEffect(() => {
        console.log("ID do projeto:", id);
       fetch(`http://localhost:5000/projects/${id}`, {
        method:'GET',
        headers:{
            'Content-Type': 'application/json',
            },
        })
        .then((resp) => resp.json())
        .then((data) => {
            setProject(data);
            setServices(data.services)
        })
            .catch(err => console.log)
     }, [id])

     useEffect(() => {
        setTimeout(()=> {
            fetch(`http://localhost:5000/projects/${id}`, {
                method:'GET',
                headers: {
                    'Content-Type' : 'application/json',
                },
                })
                .then((resp) => resp.json())
                .then((data) => {
                    setProject(data);
                })
                .catch(err => console.log(err))
            }, 1000)
     }, [id])

     function toggleProjectForm(){
        setShowProjectForm(!showProjectForm)
     }

     function toggleServiceForm(){
        setShowServiceForm(!showServiceForm)
     }

     function createService(){
        const lastService = project.services[project.services.length - 1];
        lastService.id = uuidv4();
        const lastServiceCost = lastService.cost;
        const newCost = parseFloat(project.cost) + parseFloat(lastServiceCost);

        if(newCost > parseFloat(project.budget)){
            setMessage('Orçamento ultrapassado, verifique o valor do serviço');
            setType('error')
            project.services.pop();
            return false
        }

        project.cost = newCost
        
        fetch(`http://localhost:5000/projects/${project.id}`,{
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(project),
        })
        .then((resp) => resp.json())
        .then((data) => {
            setProject(data)
           setServices(data.services)
              setShowProjectForm(!showServiceForm)
            setMessage('Serviço adicionado com sucesso!')
            setType('success')
        })
        .catch(err => console.log(err))
     }

     function removeService(id,cost){
        const servicesUpdated = project.services.filter(
            (service) => service.id !== id 
        )

        const projectUpdated = project
        projectUpdated.services = servicesUpdated
        projectUpdated.cost = parseFloat(projectUpdated.cost) - parseFloat(cost)

        fetch(`http://localhost:5000/projects/${projectUpdated.id}`,{
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(projectUpdated),
        })
        .then((resp) => resp.json())
        .then((data) => {
            setProject(projectUpdated)
            setServices(projectUpdated.services)
            setMessage('Serviço removido com sucesso!')
            setType('success')
        })
        .catch(err => console.log(err))
        }
        
       
     

     function editPost(project){
        if(project.budget < project.cost){
            setMessage('O orçamento não pode ser menor que o custo do projeto!');
            setType('error');
            return false
        }
        fetch(`http://localhost:5000/projects/${id}`,{
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                },
                body: JSON.stringify(project),
            })
            .then((resp) => resp.json())
            .then((data) => {
                setProject(data)
                setShowProjectForm(false)
                setMessage('Projeto Atualizado');
                 setType('success');
            })
            .catch(err => console.log(err))
        }
     

    return(
        
        <>
        {project.name ? (
            <div className={styles.project_details}>
                <Container customClass="column">
                    {message && <Message type={type} msg={message}/>}
                    <div className={styles.details_container}>   
                        <h1>Projeto: {project.name}</h1>
                        <button className={styles.btn} onClick={toggleProjectForm}>
                            {!showProjectForm ? 'Editar Projeto' : 'Fechar'}
                        </button>
                        {!showProjectForm ? (
                            <div className={styles.project_info}>
                                <p>
                                <span> Categoria: {project.category.name}</span>
                                </p>
                                <p>
                                <span> Orçamento: R$ {project.budget}</span>
                                </p>
                                <p>
                                <span>Total Utilizado: {project.cost}</span>   
                                </p>
                                
                                
                            </div>
                        ) : (
                            <div className={styles.project_info}>
                                <ProjectForm handleSubmit={editPost} 
                                btnText="Alterar Projeto" 
                                projectData={project}/>
                            </div>

                        )}
                    </div>
                    <div className={styles.service_form_container}>
                        <h2>Adicione um serviço:</h2>
                        <button className={styles.btn} onClick={toggleServiceForm}>
                        {!showServiceForm ? 'Adicionar Serviço' : 'Fechar'}
                        </button>
                        <div className={styles.project_info}>
                            {showServiceForm &&  
                                <ServiceForm
                                handleSubmit={createService}
                                btnText="Adicionar Serviço"
                                projectData={project}
                                />

                            }
                        </div>
                    </div>
                    <h2>Servicos</h2>
                    <Container customClass="start">
                        {services.length > 0 &&
                        services.map((service) => (
                            <ServiceCard
                            id={service.id} 
                            name={service.name}
                            cost={service.cost} 
                            description={service.description}
                            key={service.id}
                            handleRemove={removeService}>
                            </ServiceCard>
                        ))

                        }

                        {services.length === 0 && 

                        <p> Nenhum servico cadastrado </p>
                        }
                    </Container>
                </Container>
            </div>
        ):(
            <Loading />
        )}

        </>
    )
}

export default Project;