import content from '../../content/en-US/site.json';
import changelog from '../../content/en-US/changelog.json';
export default function Page(){return <main className='mx-auto max-w-4xl p-8'><h1 className='mb-10 font-display text-4xl'>{content.title}</h1>{content.sections.map(s=><section key={s.title} className='mb-10'><h2 className='mb-3 text-2xl'>{s.title}</h2><p className='leading-7'>{s.body}</p></section>)}<h2 className='text-2xl'>{changelog.title}</h2><pre className='whitespace-pre-wrap py-6'>{changelog.body}</pre></main>;}
