import {useState} from'react'

type SurveyFormProps = {
    questions:{key:string; title:string} []
    answers: Record<string, string>
    setAnswers:React.Dispatch<React.SetStateAction<Record<string,string>>>
    onReview:() => void
}
export default function SurveyForm({
    questions,
    answers,
    setAnswers,
    onReview,
}: SurveyFormProps) {
    const [error,setErrors] = useState<Record<string,string>>({})
    const handleReview = () => {
        const newErrors: Record<string,string> = {}
        if (!answers.height || isNaN(Number(answers.height)) || 
    Number(answers.height) <= 0) {
        newErrors.height = 'Height must be a positive number.'
    }
    if (!answers.weight || isNaN(Number(answers.weight)) || 
    Number(answers.weight) <= 0) {
        newErrors.weight = 'Weight must be a positive number.'
    }
    if (!answers.income || isNaN(Number(answers.income)) || 
    Number(answers.income) <= 0) {
        newErrors.income = 'Income must be a positive number.'
    }
    if (!answers.age || isNaN(Number(answers.age)) || 
    Number(answers.age) <= 0) {
        newErrors.age = 'Age must be a positive number.'
    }
    if (!answers.gender){
        newErrors.gender = 'Please select the Gender.'
    }
    if (!answers.insuranceCoverage){
        newErrors.insuranceCoverage = 'Please select the insuranceCoverage.'
    }
    if (!answers.zipCode || !/^[0-9]{5,6}$/.test(answers.zipCode))  {
        newErrors.zipCode = 'Zip need to valid.'
    }
    if(Object.keys(newErrors).length>0) {
        setErrors(newErrors)
        return
    }
    setErrors({})
    onReview()
    }
    return (
        <div className="space-y-4">
            {questions.map((q) => (
                <div key={q.key} className = "mb-4">
                    <label className="block font-medium mb-1">
                        {q.title}
                    </label>
                    {q.key ==='gender' ||
                     q.key ==='maritalStatus' ||
                     q.key ==='smokingStatus' ||
                     q.key ==='alcoholConsumption' ||
                     q.key ==='employmentStatus' ||
                     q.key ==='insuranceCoverage' ? (
                        <select value = {answers[q.key]}
                        onChange = {(e) =>setAnswers({...answers,[q.key]:e.target.value})}
                        className="border px-3 py-2 rounded w-full">
                            <option value = "">Select{q.title.toLowerCase()}</option>
                            {q.key ==='gender' && [
                                <option key = "male" value="male">Male</option>,
                                <option key = "female" value="female">Female</option>,
                                <option key = "other" value="other">Other</option>
                            ]}
                            {q.key ==='maritalStatus' && [
                                <option key = "single" value="single">Single</option>,
                                <option key = "Married" value="married">Married</option>,
                                <option key = "divorced" value="divorced">Divorced</option>,
                                <option key = "widowed" value="widowed">Widowed</option>
                            ]}{q.key ==='smokingStatus' && [
                                <option key = "never" value="never">Never</option>,
                                <option key = "occasionally" value="occasionally">Occasionally</option>,
                                <option key = "regular" value="regular">Regular</option>
                            ]}
                            {q.key ==='alcoholConsumption' && [
                                <option key = "never" value="never">Never</option>,
                                <option key = "occasionally" value="occasionally">Occasionally</option>,
                                <option key = "regular" value="regular">Regular</option>
                            ]}
                            {q.key ==='insuranceCoverage' && [
                                <option key = "yes" value="yes">Yes</option>,
                                <option key = "no" value="no">No</option>,
                            ]}
                            {q.key ==='employmentStatus' && [
                                <option key = "employed" value="employed">Employed</option>,
                                <option key = "unemployed" value="unemployed">Unemployed</option>,
                                <option key = "student" value="student">Student</option>,
                                <option key = "retired" value="retired">Retired</option>
                            ]}
                        </select>
                     ): (
                        <input 
                        type = "text"
                        value={answers[q.key] ||''}
                        onChange={(e) => setAnswers({...answers,[q.key]: e.target.value})}
                        className = "border px-3 py-2 rounded w-full"
                        placeholder = {'Enter ${q.title.toLowerCase()}'}
                        />
                     )
                    }
                    {error[q.key] && (
                        <p className = "text-red-600 text-sm mt-1"> {error[q.key]} </p>
                    )}
        </div>
         ))}
         <button onClick = {handleReview}
         className="bg-blue-600 text-white px-4 py-2 roundeed hover:bg-blue-700">
            Review
         </button>
         </div>
    )
}