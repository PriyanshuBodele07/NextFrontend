

function SubmittedPosts() {
  return (
    <>
    <div className=" w-full flex flex-wrap justify-baseline gap-4 p-4 mb-60">
        {/* post card */}
        {Array.from({ length: 20 }, (_, i) => (
            <Card key={i} />
        ))}

    </div>
    </>
  )
}
// every thing is good
export default SubmittedPosts