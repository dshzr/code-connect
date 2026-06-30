import logger from '../../../logger';
import { remark } from 'remark';
import html from 'remark-html';
import Image from 'next/image';
import { Avatar } from '../../../components/Avatar';
import styles from './page.module.css';

const getPost = async (slug) => {
  const res = await fetch(`http://localhost:3042/posts?slug=${slug}`);

  if (!res.ok) {
    logger.error(`Erro ao obter post: ${res.status} ${res.statusText}`);
    return {}
  };

  const posts = await res.json();
  if (posts.length === 0) {
    logger.error(`Post não encontrado: ${slug}`);
    return {}
  }

  const post = posts[0];
  const processedContent = await remark().use(html).process(post.markdown);
  post.markdown = processedContent.toString();
  return post;
};

export default async function Post({ params }) {
  const post = await getPost(params.slug);

  return (
    <main className={styles.container}>
      <article className={styles.post}>
        <header className={styles.header}>
          <figure>
            <Image
              width={438}
              height={133}
              src={post.cover}
              alt={`Capa do post: ${post.title}`}
            />
          </figure>
        </header>
        <section className={styles.content}>
          <h1 className={styles.title}>{post.title}</h1>
          <div className={styles.body} dangerouslySetInnerHTML={{ __html: post.markdown }} />
        </section>
        <footer className={styles.footer}>
          {post.author && (
            <Avatar
              name={post.author.username}
              imageSrc={post.author.avatar}
            />
          )}
        </footer>
      </article>
    </main>
  );
}
