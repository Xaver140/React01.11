function Felhasz() {
    const felhasznalok = [
        {id: 1, nev: 'Kovács János', eletkor: 23},
        {id: 2, nev: 'Nagy Anna', eletkor: 20},
        {id: 3, nev: 'Szabó Péter', eletkor: 25}, 
    ];

    return (
        <div> 
            <h1>Felhasználók</h1>
            <ul>
                {felhasznalok.map((f, index) => (
                    <li key={index}>{f.nev} – {f.eletkor} éves</li>
                ))}
            </ul>
        </div>
    );
}
export default Felhasz