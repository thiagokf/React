import { useParams } from "react-router-dom"
import type { RepoProps } from "../../types/repo"
import { useState, useEffect } from 'react'
import { Link } from "react-router-dom"

import Repo from "../../components/RepoCard"
import classes from "./repos.module.css"

const Repos = () => {
    const { login } = useParams<{ login: string }>()
    const [repos, setRepos] = useState<RepoProps[]>([])
    const [error, setError] = useState(false)

    useEffect(() => {
        const fetchData = async () => {
            try {
                setError(false)
                const res = await fetch(`https://api.github.com/users/${login}/repos`)
                const data = await res.json()
                console.log(data)
                const reposData = data.map((repo: any) => ({
                    name: repo.name,
                    language: repo.language,
                    stars: repo.stargazers_count,
                    forks: repo.forks_count,
                    link: repo.html_url
                }))

                setRepos(reposData)
                if (reposData.length === 0){
                    setError(true)
                }
            } catch (error) {
                console.error("Erro:", error)
            }
        }
        if (login) fetchData();
    }, [login])

    return (
        <div className={classes.body}>
            <h2>Veja os repositórios de {login}</h2>
            <div className={classes.repos}>
                {repos.map((repo) => (
                        <Repo key={repo.name} {...repo} />
                    ))}
            </div>
            {error && <p>Nenhum Repositório encontrado</p>}
            <Link to={`/`}>Voltar</Link>
        </div>
    )
}
export default Repos
