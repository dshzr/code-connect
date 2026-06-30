import logger from '../../logger';

export default async function getPosts(page) {
    const res = await fetch(`http://localhost:3042/posts?_page=${page}&_per_page=5`);

    if (!res.ok) {
        logger.error(
            `Erro ao obter posts: ${res.status} ${res.statusText}`
        );

        return []
    }

    const {data: posts, prev, next} = await res.json();

    logger.info(
        `Posts obtidos com sucesso: ${posts.length} posts`
    );
    logger.info(
        `Posts obtidos da página ${page}: ${posts.map(post => post.title).join(', ')}`
    );

    return { posts, prev, next };
}