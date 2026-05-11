import React, { useState } from "react";
import "./App.css";

const LOGO_URL = "/logo-alvo-real.jpeg";

const checklistInicial = {
  "Vistoria interna": [
    "Pintura nova",
    "Para reformar",
    "Piso em bom estado",
    "Portas funcionando",
    "Janelas funcionando",
    "Sem infiltração aparente",
  ],
  "Documentação": [
    "Matrícula atualizada",
    "Escritura disponível",
    "Tem habite-se",
    "IPTU em dia",
    "Condomínio em dia",
    "Conta de água em dia",
    "Conta de luz em dia",
  ],
  "Negociação": [
    "Aceita financiamento",
    "Aceita permuta",
    "Aceita parcelamento direto",
    "Autorização de venda assinada",
  ],
  "Geolocalização": [
    "Localização capturada pelo GPS",
    "Endereço conferido no mapa",
    "Coordenadas salvas",
    "Fotos feitas no local",
    "Ponto de referência informado",
  ],
};

function criarChecklist() {
  const obj = {};

  Object.entries(checklistInicial).forEach(([grupo, itens]) => {
    obj[grupo] = {};

    itens.forEach((item) => {
      obj[grupo][item] = false;
    });
  });

  return obj;
}

function moeda(valor) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number(valor || 0));
}

export default function App() {
  const [aba, setAba] = useState("imoveis");

  const [imoveis, setImoveis] = useState([
    {
      id: 1,
      codigo: "ALVO-0001",
      titulo: "Casa térrea com quintal",
      tipo: "Casa",
      status: "Disponível",
      valor: "650000",
      cep: "00000-000",
      bairro: "Centro",
      cidade: "São Paulo",
      uf: "SP",
      proprietario: "João Silva",
      whatsapp: "+55 11 99999-9999",
      quartos: "3",
      suites: "1",
      banheiros: "2",
      vagas: "2",
      latitude: "",
      longitude: "",
      referencia: "",
      observacoes: "Imóvel em bom estado.",
      fotos: [],
      checklist: criarChecklist(),
    },
  ]);

  const [usuarios, setUsuarios] = useState([
    {
      id: 1,
      nome: "Administrador",
      email: "admin@alvoreal.com.br",
      telefone: "+55 11 99999-9999",
      creci: "CRECI 000000-F",
      perfil: "Administrador",
    },
  ]);

  const [selecionado, setSelecionado] = useState(1);

  const imovel = imoveis.find((i) => i.id === selecionado);

  const [novo, setNovo] = useState({
    titulo: "",
    tipo: "Casa",
    status: "Captação",
    valor: "",
    cep: "",
    bairro: "",
    cidade: "",
    uf: "SP",
    proprietario: "",
    whatsapp: "",
    quartos: "",
    suites: "",
    banheiros: "",
    vagas: "",
    referencia: "",
    observacoes: "",
  });

  const [usuario, setUsuario] = useState({
    nome: "",
    email: "",
    telefone: "",
    creci: "",
    perfil: "Corretor",
  });

  function atualizarImovel(campo, valor) {
    setImoveis((lista) =>
      lista.map((i) =>
        i.id === imovel.id ? { ...i, [campo]: valor } : i
      )
    );
  }

  function adicionarImovel() {
    const id = Date.now();

    const novoImovel = {
      id,
      codigo: `ALVO-${String(imoveis.length + 1).padStart(4, "0")}`,
      ...novo,
      latitude: "",
      longitude: "",
      fotos: [],
      checklist: criarChecklist(),
    };

    setImoveis([novoImovel, ...imoveis]);
    setSelecionado(id);
  }

  function marcarChecklist(grupo, item) {
    setImoveis((lista) =>
      lista.map((i) =>
        i.id === imovel.id
          ? {
              ...i,
              checklist: {
                ...i.checklist,
                [grupo]: {
                  ...i.checklist[grupo],
                  [item]: !i.checklist[grupo][item],
                },
              },
            }
          : i
      )
    );
  }

  function capturarGPS() {
    if (!navigator.geolocation) {
      alert("Geolocalização não disponível.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const latitude = pos.coords.latitude.toFixed(7);
        const longitude = pos.coords.longitude.toFixed(7);

        setImoveis((lista) =>
          lista.map((i) =>
            i.id === imovel.id
              ? {
                  ...i,
                  latitude,
                  longitude,
                  checklist: {
                    ...i.checklist,
                    Geolocalização: {
                      ...i.checklist.Geolocalização,
                      "Localização capturada pelo GPS": true,
                      "Coordenadas salvas": true,
                    },
                  },
                }
              : i
          )
        );
      },
      () => alert("Não foi possível capturar o GPS.")
    );
  }

  function adicionarFotos(e) {
    const arquivos = Array.from(e.target.files);

    const fotos = arquivos.map((file) => ({
      nome: file.name,
      url: URL.createObjectURL(file),
    }));

    setImoveis((lista) =>
      lista.map((i) =>
        i.id === imovel.id
          ? {
              ...i,
              fotos: [...i.fotos, ...fotos],
              checklist: {
                ...i.checklist,
                Geolocalização: {
                  ...i.checklist.Geolocalização,
                  "Fotos feitas no local": true,
                },
              },
            }
          : i
      )
    );
  }

  function adicionarUsuario() {
    setUsuarios([{ id: Date.now(), ...usuario }, ...usuarios]);

    setUsuario({
      nome: "",
      email: "",
      telefone: "",
      creci: "",
      perfil: "Corretor",
    });
  }

  function exportarRelatorio() {
    const texto = `
ALVO REAL - RELATÓRIO DO IMÓVEL

Código: ${imovel.codigo}
Título: ${imovel.titulo}
Tipo: ${imovel.tipo}
Status: ${imovel.status}
Valor: ${moeda(imovel.valor)}
Cidade: ${imovel.cidade}/${imovel.uf}
Bairro: ${imovel.bairro}
CEP: ${imovel.cep}
Proprietário: ${imovel.proprietario}
WhatsApp: ${imovel.whatsapp}
Quartos: ${imovel.quartos}
Suítes: ${imovel.suites}
Banheiros: ${imovel.banheiros}
Vagas: ${imovel.vagas}
Latitude: ${imovel.latitude}
Longitude: ${imovel.longitude}
Referência: ${imovel.referencia}

Observações:
${imovel.observacoes}
`;

    const blob = new Blob([texto], { type: "text/plain" });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = `${imovel.codigo}-relatorio.txt`;

    a.click();
  }

  return (
    <div className="app">
      <header className="topo">
        <img src={LOGO_URL} alt="ALVO REAL" className="logo" />

        <div>
          <h1>ALVO REAL</h1>
          <p>Sistema Imobiliário Brasil</p>
        </div>
      </header>

      <nav className="menu">
        <button onClick={() => setAba("imoveis")}>Imóveis</button>
        <button onClick={() => setAba("usuarios")}>Usuários</button>
      </nav>

      {aba === "usuarios" && (
        <section className="card">
          <h2>Usuários</h2>

          <div className="grid">
            <input
              placeholder="Nome"
              value={usuario.nome}
              onChange={(e) =>
                setUsuario({ ...usuario, nome: e.target.value })
              }
            />

            <input
              placeholder="E-mail"
              value={usuario.email}
              onChange={(e) =>
                setUsuario({ ...usuario, email: e.target.value })
              }
            />

            <input
              placeholder="WhatsApp"
              value={usuario.telefone}
              onChange={(e) =>
                setUsuario({ ...usuario, telefone: e.target.value })
              }
            />

            <input
              placeholder="CRECI"
              value={usuario.creci}
              onChange={(e) =>
                setUsuario({ ...usuario, creci: e.target.value })
              }
            />

            <select
              value={usuario.perfil}
              onChange={(e) =>
                setUsuario({ ...usuario, perfil: e.target.value })
              }
            >
              <option>Administrador</option>
              <option>Corretor</option>
              <option>Captador</option>
              <option>Vistoriador</option>
              <option>Financeiro</option>
            </select>
          </div>

          <button className="principal" onClick={adicionarUsuario}>
            Adicionar usuário
          </button>

          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>E-mail</th>
                <th>Telefone</th>
                <th>CRECI</th>
                <th>Perfil</th>
              </tr>
            </thead>

            <tbody>
              {usuarios.map((u) => (
                <tr key={u.id}>
                  <td>{u.nome}</td>
                  <td>{u.email}</td>
                  <td>{u.telefone}</td>
                  <td>{u.creci}</td>
                  <td>{u.perfil}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {aba === "imoveis" && (
        <main className="layout">
          <section className="card">
            <h2>Novo imóvel</h2>

            <div className="grid">
              <input
                placeholder="Título"
                value={novo.titulo}
                onChange={(e) =>
                  setNovo({ ...novo, titulo: e.target.value })
                }
              />

              <input
                placeholder="Valor R$"
                value={novo.valor}
                onChange={(e) =>
                  setNovo({ ...novo, valor: e.target.value })
                }
              />

              <input
                placeholder="CEP"
                value={novo.cep}
                onChange={(e) =>
                  setNovo({ ...novo, cep: e.target.value })
                }
              />

              <input
                placeholder="Bairro"
                value={novo.bairro}
                onChange={(e) =>
                  setNovo({ ...novo, bairro: e.target.value })
                }
              />

              <input
                placeholder="Cidade"
                value={novo.cidade}
                onChange={(e) =>
                  setNovo({ ...novo, cidade: e.target.value })
                }
              />

              <input
                placeholder="UF"
                value={novo.uf}
                onChange={(e) =>
                  setNovo({ ...novo, uf: e.target.value })
                }
              />

              <input
                placeholder="Proprietário"
                value={novo.proprietario}
                onChange={(e) =>
                  setNovo({ ...novo, proprietario: e.target.value })
                }
              />

              <input
                placeholder="WhatsApp"
                value={novo.whatsapp}
                onChange={(e) =>
                  setNovo({ ...novo, whatsapp: e.target.value })
                }
              />
            </div>

            <button className="principal" onClick={adicionarImovel}>
              Salvar imóvel
            </button>

            <h2>Lista de imóveis</h2>

            {imoveis.map((i) => (
              <button
                className="item"
                key={i.id}
                onClick={() => setSelecionado(i.id)}
              >
                <strong>{i.codigo}</strong>
                <br />
                {i.titulo}
                <br />
                {moeda(i.valor)}
              </button>
            ))}
          </section>

          {imovel && (
            <section className="card">
              <h2>{imovel.titulo}</h2>

              <p>
                <strong>{imovel.codigo}</strong>
              </p>

              <div className="grid">
                <input
                  value={imovel.titulo}
                  onChange={(e) =>
                    atualizarImovel("titulo", e.target.value)
                  }
                />

                <input
                  value={imovel.valor}
                  onChange={(e) =>
                    atualizarImovel("valor", e.target.value)
                  }
                />

                <input
                  value={imovel.proprietario}
                  onChange={(e) =>
                    atualizarImovel("proprietario", e.target.value)
                  }
                />

                <input
                  value={imovel.whatsapp}
                  onChange={(e) =>
                    atualizarImovel("whatsapp", e.target.value)
                  }
                />

                <input
                  placeholder="Latitude"
                  value={imovel.latitude}
                  onChange={(e) =>
                    atualizarImovel("latitude", e.target.value)
                  }
                />

                <input
                  placeholder="Longitude"
                  value={imovel.longitude}
                  onChange={(e) =>
                    atualizarImovel("longitude", e.target.value)
                  }
                />

                <input
                  placeholder="Ponto de referência"
                  value={imovel.referencia}
                  onChange={(e) =>
                    atualizarImovel("referencia", e.target.value)
                  }
                />
              </div>

              <button className="principal" onClick={capturarGPS}>
                Capturar GPS
              </button>

              <button className="secundario" onClick={exportarRelatorio}>
                Exportar relatório
              </button>

              <h3>Fotos</h3>

              <input
                type="file"
                accept="image/*"
                capture="environment"
                multiple
                onChange={adicionarFotos}
              />

              <div className="fotos">
                {imovel.fotos.map((foto, index) => (
                  <img key={index} src={foto.url} alt={foto.nome} />
                ))}
              </div>

              <h3>Checklist</h3>

              {Object.entries(imovel.checklist).map(([grupo, itens]) => (
                <div key={grupo} className="checkgrupo">
                  <h4>{grupo}</h4>

                  {Object.entries(itens).map(([item, marcado]) => (
                    <label key={item}>
                      <input
                        type="checkbox"
                        checked={marcado}
                        onChange={() => marcarChecklist(grupo, item)}
                      />

                      {item}
                    </label>
                  ))}
                </div>
              ))}
            </section>
          )}
        </main>
      )}
    </div>
  );
}