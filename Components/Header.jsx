
export default function Header({tap,status}){
  return(
    <section className="head">
      <div>{status} Wins</div>
      <h3>Memory Game</h3>
      <button onClick={tap}>NewGame</button>
    </section>
  )
}