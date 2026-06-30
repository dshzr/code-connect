import logger from '../../../logger';


const getPost = async (slug) => {
     const res = await fetch(`http://localhost:3042/posts?slug=${slug}`);
     
    if (!res.ok) {
        logger.error(
            `Erro ao obter post: ${res.status} ${res.statusText}`
        );
        return {}
    };

    const posts = await res.json();
    if(posts.length === 0) {
        logger.error(`Post não encontrado: ${slug}`);
        return {}
    }
    return posts[0];
};

export default async function Post({ params }) {

    const slug = params.slug;
    const post = await getPost(slug);

  return (
    <div>
      <h1>Post: {post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}