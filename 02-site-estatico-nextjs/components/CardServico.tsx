// components/CardServico.tsx
export function CardServico() {
  return (
    /* MISSÃO MAKER 1: Altere as classes do Tailwind abaixo para customizar o card.
      Mude a cor da borda, adicione um fundo diferente (ex: bg-slate-900 para tema escuro ou cores suaves)
    */
    <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
     
      {/* MISSÃO MAKER 2: Altere o emoji abaixo para combinar com o serviço que você vai criar */}
      <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-2xl mb-4">
        🏋️‍♂️
      </div>

      {/* MISSÃO MAKER 3: Digite um título chamativo para o seu serviço técnico */}
      <h3 className="text-xl font-bold text-slate-800 mb-2">
        Como ficar gostoso e forte
      </h3>

      {/* MISSÃO MAKER 4: Escreva uma breve descrição explicando o que esse serviço faz */}
      <p className="text-sm text-slate-500 leading-relaxed">
        1°se matricule na gym Pietro, depois é só treinar todo dia e comer.
      </p>

      {/* MISSÃO MAKER 5: Altere o texto abaixo e mude a cor do texto no Tailwind para combinar com seu tema */}
      <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-blue-600">
        ➔ Saiba Mais
      </div>
    </div>
  );
}