import Image from "next/image"
import { Avatar } from "../Avatar"

import styles from "./cardpost.module.css"
import Link from "next/link"

export const CardPost = ({ post }) => {
    return (
        <article className={styles.card}>
            <header className={styles.header}>
                <figure>
                    <Image width={438} height={133} src={post.cover} alt={`capa do post de ${post.title}`} />  
                </figure>
            </header>
            <section className={styles.content}>
                <h2>{post.title}</h2>
                <p>{post.body}</p>
                <Link href={`/post/${post.id}`}>Ver detalhes</Link>
            </section>
            <footer className={styles.footer}>
                <Avatar 
                    name={post.author.username}
                    imageSrc={post.author.avatar} 
                />
            </footer>
        </article>
    )
}
