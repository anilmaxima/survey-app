import { useState } from 'react'
import SurveyForm from './components/SurveyForm'
import ReviewPage from './components/ReviewPage'

type Answers = {
  age?: string
  gender?: string
  maritalStatus?: string
  zipCode?: string
  height?: string
  weight?: string
  smokingStatus?: string
  alcoholConsumption?: string
  income?: string
  insuranceCoverage?: string
  employmentStatus?: string
}

const questions: {key: keyof Answers;
  title: string}[]
= [
{key:'age',title:'what is your age?'},
{key:'gender',title:'enter your gender'},
{key:'maritalStatus',title:'what is your maritalStatus?'},
{key:'zipCode',title:'enter your Zip Code'},
{key:'height',title:'what is your height?'},
{key:'weight',title:'what is your weight?'},
{key:'smokingStatus',title:'what is your smoking status?'},
{key:'alcoholConsumption',title:'alcoholConsumption?'},
{key:'income',title:'what is your income?'},
{key:'insuranceCoverage',title:'insuranceCoverage?'},
{key:'employmentStatus',title:'employmentStatus?'},
]

export default function App() {
  const[page,setPage] = useState<'form' | 'review'| 'success'>('form')
  const[answers,setAnswers] = useState<Answers>({})
  const [submitError,setSubmitError] = useState('')
  const[submitSuccess,setSubmitSuccess] = useState(false)
  const onSubmit = async() => {
    try{
      for(const q of questions) {
        await fetch('http://localhost:3000/response',{
          method: 'POST',
          headers:{'Content-Type':'application/json'},
          body:JSON.stringify({
            question:q.title,
            answer:answers[q.key] || '',
          })
        })
      }
      setSubmitSuccess(true)
      setPage('success')
    } catch (err) {
      console.error('Submit error:', err)
      setSubmitError('Submission Failed. please try again')
    }
  }

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 text-center"> WaterLily SurveyApp </h1>
      {page ==='form' ? (
        <SurveyForm 
        questions = {questions}
        answers = {answers}
        setAnswers = {setAnswers}
        onReview = {() => setPage('review')} />
      ) : ( 
        <ReviewPage
        responses = { questions.map((q) => ({
          question:q.title,
          answer: answers[q.key] ||'',
        }))}
        onRetake = {() => {
          setAnswers({})
          setPage('form')
        }}
        onEdit = {() => setPage('form')}
        onSubmit = {onSubmit}
        submitError = {submitError}
        submitSuccess = {submitSuccess}
        />
      )}
    </div>
  )
}