import { LuCode } from "react-icons/lu";
import { FaRegStar } from "react-icons/fa";
import { BiGitRepoForked } from "react-icons/bi";
import { GoRepo } from "react-icons/go";

import type { RepoProps } from "../../types/repo"
import classes from "./Repo.module.css"

const Repo = ({
    name,
    language,
    stars,
    forks,
    link}: RepoProps) => {
    return (
    <div className={classes.body}>
        <div>
            <h3>{name}</h3>
            <p className={classes.leanguage}>
                <LuCode />
                <span>{language}</span>
            </p>
        </div>

        <div className={classes.status}>
            <div className={classes.icons}>
                <FaRegStar />
                <span>{stars}</span>
            </div>
            <div className={classes.icons}>
                <BiGitRepoForked />
                <span>{forks}</span>
            </div>
        </div>

        <a className={classes.link} href={link} target="_blank" rel="noopener noreferrer"> 
            <span>Ver código</span>
            <GoRepo />
        </a>
    </div>
);
}

export default Repo
