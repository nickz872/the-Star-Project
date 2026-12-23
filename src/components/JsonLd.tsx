export function JsonLd({data}:{data:unknown}){
  // Serialize trusted project constants; escape markup delimiters before emitting a script.
  const text=JSON.stringify(data).replace(/</g,"\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:text}}/>;
}
