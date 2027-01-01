import './Main.css';


const specials = [
  {
    name: 'Crostini',
    text: 'Homemade baguette with fresh tomato and basil over warm melted mozzarella.',
    image: '/images/Crostini.jpg',
  },
  {
    name: 'Pasta',
    text: 'Homemade rigatoni with pomodoro sauce.',
    image: '/images/Pasta.jpg',
  },
  {
    name: 'Salad',
    text: 'Fresh, crunchy lettuce with onion, feta cheese and Greek vinaigrette.',
    image: '/images/Salad.jpg',
  },
];

function Main() {
  return (
    <main>
      <section className="hero section">
        <div>
          <h1>Your table is waiting</h1>
          <p>Pick a date, time and party size, and reserve in a few steps.</p>
          <a className="button" href="/reservations">Reserve a table</a>
        </div>
        <img src="/images/Reserve.jpg" alt="Reserve a table at our restaurant" />
      </section>

      <section className="section" aria-labelledby="specials-heading">
        <h2 id="specials-heading">This week's specials</h2>
        <div className="card-grid">
          {specials.map((special) => (
            <article className="card" key={special.name}>
              <img src={special.image} alt={special.name} />
              <div className="card-body">
                <h3>{special.name}</h3>
                <p>{special.text}</p>
                <a className="button" href="/order-online">Order online</a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Main;