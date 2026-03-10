export default function Box({ src, click, selected }) {
  return (
    <div onClick={click}>
      {selected ? <img src={src} alt="" /> :
      <img src="./../IMG/hiddenBox.avif"/>
      }
    </div>
  );
}
