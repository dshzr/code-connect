import React from 'react';
import { CardPost } from '../components/CardPost';
import styles from './page.module.css';
import getPosts from '../services/posts/getPosts';
import Link from 'next/link';


export default async function Home({ searchParams }) {
  const { posts, prev, next } = await getPosts(searchParams.page || 1);

  return (
    <main className={styles.container}>
      <div className={styles.main}>
        {posts.map((post) => (
          <CardPost key={post.id} post={post} />
        ))}
      </div>

      <nav className={styles.pagination} aria-label="Paginação">
        {prev && (
          <Link href={`/?page=${prev}`} className={styles.link}>
            Página anterior
          </Link>
        )}
        {next && (
          <Link href={`/?page=${next}`} className={styles.link}>
            Próxima página
          </Link>
        )}
      </nav>

    </main>
  )
}