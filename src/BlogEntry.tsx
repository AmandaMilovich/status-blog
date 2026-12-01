export type BlogEntryProps = {
  title: string
  body: string
  date?: string
}

export const BlogEntry = ({ title, body, date }: BlogEntryProps) => {
  return (
    <div className="bg-white border-purple-950 border-3 rounded-xl p-2">
      <p className="text-2xl text-black font-bold">{title}</p>
      <p className="text-md text-gray-800">{body}</p>
      <p className="text-sm text-gray-500 italic text-right">{date}</p>
    </div>
  )
}
