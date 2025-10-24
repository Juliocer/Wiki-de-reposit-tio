
import { useState } from 'react';
import gitLogo from '../assets/github.png'
import Input from '../components/Input';
import Button from '../components/Button';
import ItemRepo from '../components/ItemRepo/index';
import { api } from '../services/api'

import { Container } from './styles';

function App() {

  const [currentRepo, setCurrentRepo] = useState('');
  const [user, setUser] = useState('');
  const [repos, setRepos] = useState([]);

  const handleSearchUser = async () => {
    try {
      const { data } = await api.get(`/users/${user}`)
      if (data.id) {
        setRepos([]);
        alert(`Usuário encontrado: ${data.login}`);
        return
      }
      alert('Usuário não encontrado')
    } catch (error) {
      alert('Usuário não encontrado. Verifique o nome e tente novamente.');
      console.error(error);
    }
  };

  const handleSearchRepo = async () => {
    try {
      const { data } = await api.get(`repos/${user}/${currentRepo}`)

      if (data.id) {

        const isExist = repos.find(repo => repo.id === data.id)

        if (!isExist) {
          setRepos(prev => [...prev, data])
          setCurrentRepo('')
          return
        }
      }
      alert('Repositório não encontrado')
    } catch (error) {
      alert('Repositório não encontrado. Verifique o nome e tente novamente.');
      console.error(error);
    }
  };

  const handleRemoveRepo = (id) => {
    console.log('Removendo registro', id);

    const novaLista = repos.filter(repo => repo.id !== id);

    setRepos(novaLista);

  }

  return (
    <>
      <Container>
        <img src={gitLogo} width={72} height={72} alt='GitHub Logo' />

        <Input value={user} onChange={(e) => setUser(e.target.value)} placeholder={`Digite o Usuario`} />
        <Button onclick={handleSearchUser} />

        <Input value={currentRepo} onChange={(e) => setCurrentRepo(e.target.value)} placeholder={`Digite o nome do repositorio`} />
        <Button onclick={handleSearchRepo} />
        
        {repos.map(repo => <ItemRepo handleRemoveRepo={handleRemoveRepo} repo={repo} />)}
      </Container>
    </>
  );
}

export default App;
