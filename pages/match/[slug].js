import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import remark from 'remark';
import html from 'remark-html';
import { NextSeo } from 'next-seo';

export default function Post({ data, content }) {
  return (
    <div style={{padding:20}}>
      <NextSeo title={data.title} description="Match prediction"/>
      <h1>{data.title}</h1>
      <div dangerouslySetInnerHTML={{__html:content}}/>
    </div>
  );
}

export async function getStaticPaths() {
  const files = fs.readdirSync('content');
  return {
    paths: files.map(f => ({ params: { slug: f.replace('.md','') } })),
    fallback: false
  };
}

export async function getStaticProps({ params }) {
  const file = fs.readFileSync(path.join('content', params.slug+'.md'),'utf8');
  const { data, content } = matter(file);
  const processed = await remark().use(html).process(content);

  return {
    props: { data, content: processed.toString() }
  };
}
