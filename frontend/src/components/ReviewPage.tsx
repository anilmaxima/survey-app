interface ReviewPageProps{
    responses:{question: string; answer:string}[]
    onRetake:() => void
    onEdit:() => void
    onSubmit:() => void
    submitError: string
    submitSuccess?: boolean
}
export default function ReviewPage ({
    responses,
    onRetake,
    onEdit,
    onSubmit,
    submitError,
    submitSuccess
}: ReviewPageProps) {
    return ( 
        <div className="space-y-4">
            <h2 className="text-2xl font-semibold mb-4"> Your Submitted Answers</h2>
            {responses.map((r,idx) => (
                <div key = {idx}>
                    <p className =" font-medium">{r.question}</p>
                    <p className =" mb-2 text-gray-700">{r.answer}</p>
                    </div>
            ))}
            {submitError && <p className = "text-red-600"> {submitError}</p>}
            {submitSuccess && (
                <div className="text-green-600 font-semibold mt-4"> Submission successful! Thank you
        </div>
            )}
            <div className="flex space-x-4">
                <button 
                onClick = {onSubmit}
                className="bg-green-600 text-white px-4 py-2 rounde hover:bg-green-700"> Submit</button>
                <button 
                onClick = {onEdit}
                className="bg-gray-600 text-white px-4 py-2 rounde hover:bg-green-700"> Edit</button>
                <button 
                onClick = {onRetake}
                className="bg-red-600 text-white px-4 py-2 rounde hover:bg-green-700"> Retake</button>
            </div>
            </div>
    )
}