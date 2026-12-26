import { useState } from 'react';
import './App.css';

function App() {
    const [altura, setAltura] = useState('');
    const [peso, setPeso] = useState('');

    const alturaNumero = Number(altura);
    const pesoNumero = Number(peso);
    const imc = alturaNumero > 0 && pesoNumero > 0
        ? pesoNumero / (alturaNumero * alturaNumero)
        : null;

    function classificacao(valor) {
        if (valor < 18.5) return 'Abaixo do peso';
        if (valor < 25) return 'Peso normal';
        if (valor < 30) return 'Sobrepeso';
        if (valor < 35) return 'Obesidade grau I';
        if (valor < 40) return 'Obesidade grau II';
        return 'Obesidade grau III';
    }

    const faixas = [
        { faixa: 'Abaixo de 18,5', texto: 'Abaixo do peso' },
        { faixa: '18,5 a 24,9', texto: 'Peso normal' },
        { faixa: '25,0 a 29,9', texto: 'Sobrepeso' },
        { faixa: '30,0 a 34,9', texto: 'Obesidade grau I' },
        { faixa: '35,0 a 39,9', texto: 'Obesidade grau II' },
        { faixa: '40,0 ou mais', texto: 'Obesidade grau III' },
    ];

    return (
        <main className="calculadora">
            <h1>Calculadora de IMC</h1>

            <form>
                <label htmlFor="altura">Altura (m)</label>
                <input
                    id="altura"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="Ex.: 1.75"
                    value={altura}
                    onChange={(evento) => setAltura(evento.target.value)}
                />

                <label htmlFor="peso">Peso (kg)</label>
                <input
                    id="peso"
                    type="number"
                    step="0.1"
                    min="0"
                    placeholder="Ex.: 70"
                    value={peso}
                    onChange={(evento) => setPeso(evento.target.value)}
                />
            </form>

            {imc !== null && (
                <p className="resultado">
                    Seu IMC é {imc.toFixed(2).replace('.', ',')} — {classificacao(imc)}
                </p>
            )}

            <table>
                <thead>
                    <tr>
                        <th>IMC</th>
                        <th>Classificação</th>
                    </tr>
                </thead>
                <tbody>
                    {faixas.map((item) => (
                        <tr
                            key={item.texto}
                            className={imc !== null && classificacao(imc) === item.texto ? 'destaque' : ''}
                        >
                            <td>{item.faixa}</td>
                            <td>{item.texto}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </main>
    );
}

export default App;
