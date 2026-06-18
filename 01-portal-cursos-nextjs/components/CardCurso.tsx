import { CursoProps } from '@/types/curso';
interface CardCursoComponentProps {
    curso: CursoProps;
}
export function CardCurso({ curso }: CardCursoComponentProps) {
    // Lógica de Negócio: validação booleana para verificar gratuidade institucional via PSG
    const isPSG = curso.programa === "PSG";
    return (
        <div className={`p-5 rounded-xl border transition-all shadow-sm bg-white flex flex-col justify-between
${isPSG ? 'border-amber-400 bg-amber-50/20' : 'border-slate-200'}
`}>
            <div>
                <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-bold uppercase tracking-wide text-slate-600 bg-slate-100 px-2 py-1 
rounded">
                        {curso.modalidade}
                    </span>
                    <span className={`text-xs font-semibold px-2 py-1 rounded
${curso.formato === 'EAD' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}
`}>
                        {curso.formato}
                    </span>
                </div>
                <h3 className="font-extrabold text-lg text-slate-800 line-clamp-2 mb-1">{curso.titulo}</h3>
                <p className="text-sm text-slate-500">Carga Horária: {curso.cargaHoraria}h</p>
            </div>
            <div className="border-t border-slate-100 mt-4 pt-3 text-sm font-medium text-slate-700">
                {curso.preco ? (
                    <span>R$ {curso.preco.toFixed(2)}</span>
                ) : (
                    <span className="text-emerald-600 font-bold">
                        {isPSG ? "Gratuito (PSG)" : `Gratuito (${curso.programa || 'Bolsa'})`}
                    </span>
                )}
            </div>
        </div>
    );
}
