import {useState,type ImgHTMLAttributes} from 'react';
import {ImageOff} from 'lucide-react';
export function SourceImage(props:ImgHTMLAttributes<HTMLImageElement>){const [failed,setFailed]=useState(false);if(failed)return <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-nb-off-white text-nb-black/50" role="img" aria-label={props.alt||'Imagem indisponível'}><ImageOff className="w-8 h-8"/><span className="nb-caption">Imagem indisponível</span></div>;return <img {...props} onError={()=>setFailed(true)}/>;}
