import { Button } from '../../components/ui/Button';

export function Settings() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      <div>
        <h1 className="text-3xl md:text-4xl font-black uppercase text-black mb-2">Settings</h1>
        <p className="text-gray-600 font-bold uppercase tracking-widest text-sm">Manage your profile and preferences.</p>
      </div>

      <div className="bg-white p-6 md:p-10 rounded-xl border-2 border-black brutal-shadow space-y-8">
        
        <div>
          <h2 className="font-black uppercase text-xl border-b-2 border-black pb-4 mb-6">Profile Information</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-black uppercase text-black mb-2 tracking-widest">
                  Full Name
                </label>
                <input
                  type="text"
                  defaultValue="Student Name"
                  className="w-full bg-white border-2 border-black p-3 rounded-lg text-black font-bold focus:outline-none focus:bg-accent-yellow/10 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-black uppercase text-black mb-2 tracking-widest">
                  Email Address
                </label>
                <input
                  type="email"
                  defaultValue="student@college.edu"
                  disabled
                  className="w-full bg-gray-100 border-2 border-gray-300 p-3 rounded-lg text-gray-500 font-bold cursor-not-allowed"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-black uppercase text-black mb-2 tracking-widest">
                College / University
              </label>
              <input
                type="text"
                defaultValue="Engineering Institute of Technology"
                className="w-full bg-white border-2 border-black p-3 rounded-lg text-black font-bold focus:outline-none focus:bg-accent-yellow/10 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-black uppercase text-black mb-2 tracking-widest">
                Phone Number (WhatsApp)
              </label>
              <input
                type="tel"
                defaultValue="+91 98765 43210"
                className="w-full bg-white border-2 border-black p-3 rounded-lg text-black font-bold focus:outline-none focus:bg-accent-yellow/10 transition-colors"
              />
            </div>

            <Button variant="primary">Save Changes</Button>
          </form>
        </div>

        <div className="pt-8 mt-8 border-t-2 border-black">
          <h2 className="font-black uppercase text-xl border-b-2 border-black pb-4 mb-6 text-red-600">Danger Zone</h2>
          <p className="text-sm font-bold text-gray-600 mb-4">Once you delete your account, there is no going back. Please be certain.</p>
          <Button variant="outline" className="text-red-600 border-red-600 hover:bg-red-600 hover:text-white border-2">
            Delete Account
          </Button>
        </div>
      </div>
    </div>
  );
}
