const get=id=>document.getElementById(id);
let runtime=null;
async function init(){
 if(runtime)return runtime;
 get('status').textContent='Descargando Python (primera vez)…';
 await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';s.onload=resolve;s.onerror=()=>reject(new Error('No se pudo descargar Pyodide.'));document.head.append(s);});
 const py=await loadPyodide({indexURL:'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/'});
 const response=await fetch('analizadorlexico.py');if(!response.ok)throw new Error('No se pudo cargar el analizador.');
 py.FS.writeFile('analizadorlexico.py',await response.text());
 await py.runPythonAsync(`import json
from analizadorlexico import analizador_lexico, analizador_sintactico, ejecutar
def analizar_demo(codigo):
    tokens, lexicos = analizador_lexico(codigo)
    sintacticos = analizador_sintactico(tokens) if not lexicos else []
    resultado = None
    error_ejecucion = None
    if not lexicos and not sintacticos:
        try:
            resultado = ejecutar(tokens)
        except Exception as error:
            error_ejecucion = str(error)
    return json.dumps({"tokens": tokens, "lexicos": lexicos, "sintacticos": sintacticos, "resultado": resultado, "error_ejecucion": error_ejecucion}, ensure_ascii=False)
`);
 runtime=py;return py;
}
get('valid').onclick=()=>{get('source').value='$ Prueba de retorno literal\nretorna 42.';};
get('invalid').onclick=()=>{get('source').value='ent cantidad igual @.\nretorna cantidad.';};
get('run').onclick=async()=>{
 const button=get('run');button.disabled=true;
 get('summary').textContent='Analizando…';get('tokens').replaceChildren();get('output').textContent='';get('status').className='status';
 try{
  const py=await init();get('status').textContent='Ejecutando analizador Python…';
  py.globals.set('codigo_demo',get('source').value);
  const r=JSON.parse(await py.runPythonAsync('analizar_demo(codigo_demo)'));
  for(const [type,value,line] of r.tokens){const row=document.createElement('tr');for(const val of [line,type,value]){const td=document.createElement('td');td.textContent=String(val);row.append(td);}get('tokens').append(row);}
  const errors=[...r.lexicos,...r.sintacticos,...(r.error_ejecucion?[r.error_ejecucion]:[])];
  get('summary').textContent=r.tokens.length+' tokens · '+(errors.length?errors.length+' errores':'Análisis correcto');
  get('output').textContent=errors.length?errors.join('\n'):JSON.stringify(r.resultado,null,2);
  get('status').textContent='Análisis terminado.';
 }catch(e){get('status').className='status error';get('status').textContent='No se pudo ejecutar: '+e.message;get('summary').textContent='Ejecución no disponible.';}
 finally{button.disabled=false;}
};
