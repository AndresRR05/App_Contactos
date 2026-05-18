import ContactsList from '../components/ContactsList'
import ContactForm from '../components/ContactForm'

export default function ContactsPage(){
  return (
    <div className="w-full max-w-5xl flex gap-6 mx-auto py-8">
      <div className="w-2/3">
        <ContactsList />
      </div>
      <div className="w-1/3">
        <ContactForm />
      </div>
    </div>
  )
}
