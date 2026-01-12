function Termek() {
    const termekek = [
        {nev: "kulacs", ar: 1800, darab: 10},
        {nev: "táska", ar: 2500, darab: 8},
        {nev: "banán", ar: 300, darab: 15},
        {nev: "tej", ar: 500, darab: 12}
    ];

    return (
        <div>
            <h1>Termékek</h1>
            <ul>
                {termekek.map((t, index) => (
                    <li key={index}>{t.nev} - ár: {t.ar} Ft - darab: {t.darab} db</li>
                ))}
            </ul>
        </div>
    );
}
export default Termek