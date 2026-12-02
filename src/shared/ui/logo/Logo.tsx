import kibitoIcon from './kibito-icon.png'

type Props = { className?: string }

export function Logo({ className }: Props) {
  return <img src={kibitoIcon} alt="Kibito" className={className} />
}