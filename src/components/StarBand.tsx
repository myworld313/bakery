import starTile from '../assets/star-tile.svg'

export default function StarBand() {
  return (
    <div
      aria-hidden="true"
      className="h-10 bg-repeat-x"
      style={{ backgroundImage: `url("${starTile}")` }}
    />
  )
}
