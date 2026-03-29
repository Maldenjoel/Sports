import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export default function Home({ posts }) {
  return (
    <div style={{padding:20}}>
      <h1>Sports Predictions</h1>
      {posts.map(p => (
        <div key={p.slug}>
          <h3>{p.title}</h3>
          <a href={`/match/${p.slug}`}>View</a>
        </div>
      ))}
    </div>
  );
}

export async function getStaticProps() {
  const dir = path.join(process.cwd(), 'content');
  const files = fs.readdirSync(dir);

  const posts = files.map(file => {
    const data = matter(fs.readFileSync(path.join(dir,file),'utf8')).data;
    return { slug: file.replace('.md',''), ...data };
  });

  return { props: { posts } };
}
