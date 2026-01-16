export default async function Blogpage({params}){
  const {title} =await params;
  return <h1>Blog page{title}</h1>;
}