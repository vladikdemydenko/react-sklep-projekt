import { useState } from 'react'

const PRODUCTS = [
  { id: 1, name: "Buty", price: 500 },
  { id: 2, name: "Czapka", price: 270 },
  { id: 3, name: "Koszula", price: 800 },
  { id: 4, name: "Sweter", price: 1000 },
  { id: 5, name: "Bielizna", price: 180 },
];

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [log, setLog] = useState("");
  const [haslo, setHaslo] = useState("");
  const [koszyk, setKoszyk] = useState([]);
  const [filtracja, setFiltracja] = useState("");
  const [sortowanie, setSortowanie] = useState("none");

  const handleLogin = () => {
    if (log === "user" && haslo === "user") {
      setIsLoggedIn(true);
    } else {
      alert("Błędny login lub hasło!");
    }
  };

  const doKoszyka = (product) => {
    setKoszyk([...koszyk, product]);
  };

  let filteredProducts = PRODUCTS.filter(product => 
    product.name.toLowerCase().includes(filtracja.toLowerCase())
  );

  if (sortowanie === "asc") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortowanie === "desc") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Sklep internetowy</h1>
      
      {!isLoggedIn ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '250px' }}>
          <h2>Zaloguj się</h2>
          <input 
            type="text" 
            placeholder="Login" 
            value={log}
            onChange={(e) => setLog(e.target.value)} 
          />
          <input 
            type="password" 
            placeholder="Hasło" 
            value={haslo}
            onChange={(e) => setHaslo(e.target.value)} 
          />
          <button onClick={handleLogin}>Wejść</button>
        </div>
      ) : (
        <div>
          <h2>Witamy, {log}!</h2>
          <hr />

          <div style={{ display: 'flex', gap: '40px' }}>
            <div style={{ flex: 1 }}>
              <h3>Towary:</h3>
              <div style={{ marginBottom: '20px', background: '#f9f9f9', padding: '10px' }}>
                <input 
                  type="text" 
                  placeholder="Szukaj po nazwie..." 
                  value={filtracja}
                  onChange={(e) => setFiltracja(e.target.value)}
                  style={{ marginRight: '10px' }}
                />
                
                <select onChange={(e) => setSortowanie(e.target.value)} value={sortowanie}>
                  <option value="none">Sortowanie</option>
                  <option value="asc">Cena: rosnąco</option>
                  <option value="desc">Cena: malejąco</option>
                </select>
              </div>

              {filteredProducts.map(product => (
                <div key={product.id} style={{ border: '1px solid #ccc', margin: '10px 0', padding: '10px', borderRadius: '8px' }}>
                  <h4>{product.name} — {product.price} zł</h4>
                  <button onClick={() => doKoszyka(product)}>Dodaj do koszyka</button>
                </div>
              ))}
            </div>

            <div style={{ width: '300px', borderLeft: '2px solid #eee', paddingLeft: '20px' }}>
              <h3>Koszyk </h3>
              {koszyk.length === 0 ? <p>Koszyk jest pusty</p> : (
                <div>
                  {koszyk.map((item, index) => (
                    <div key={index} style={{ fontSize: '14px', borderBottom: '1px solid #eee' }}>
                      <p>{item.name} — {item.price} zł</p>
                    </div>
                  ))}
                  <h4>Suma: {koszyk.reduce((total, item) => total + item.price, 0)} zł</h4>
                  <button onClick={() => setKoszyk([])} style={{ color: 'red' }}>Wyczyść koszyk</button>
                </div>
              )}
            </div>
          </div>

          <div style={{ marginTop: '50px', paddingTop: '20px', borderTop: '1px solid #eee' }}>
            <button onClick={() => setIsLoggedIn(false)} style={{ padding: '10px 20px', cursor: 'pointer' }}>
              Wyjść z konta
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;