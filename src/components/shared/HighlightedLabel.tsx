type HighlightedLabelProps = {
  text: string
}

const HighlightedLabel = ({ text }: HighlightedLabelProps) => {
  const [first, ...rest] = text.split(' ')
  return (
    <div className="text-[15px] font-semibold">
      <span className="text-[#ea4a4a]">{first}</span>{' '}
      <span className="text-current">{rest.join(' ')}</span>
    </div>
  )
}

export default HighlightedLabel
