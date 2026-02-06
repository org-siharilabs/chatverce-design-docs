import { Plus, Download, Upload, Settings, Search, Filter } from 'lucide-react'

export default function CRMTablePage() {
  const mockContacts = [
    { name: 'Sarah Chen', email: 'sarah@example.com', phone: '+1 555-0123', tags: ['VIP', 'Active'], lastContact: '2h ago' },
    { name: 'Mike Johnson', email: 'mike@company.com', phone: '+1 555-0456', tags: ['Lead'], lastContact: '1d ago' },
    { name: 'Emma Wilson', email: 'emma@startup.io', phone: '+1 555-0789', tags: ['Customer'], lastContact: '3d ago' },
  ]

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">CRM Table</h1>
        <p className="text-xl text-gray-600">
          Powerful data table for managing customer contacts, with filtering, sorting, and bulk actions.
        </p>
      </div>

      {/* Preview */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Preview</h2>
        <div className="border rounded-xl overflow-hidden bg-gray-50 p-6">
          <div className="bg-white rounded-lg border overflow-hidden">
            {/* Toolbar */}
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center gap-4">
                <h2 className="font-semibold">Contacts</h2>
                <span className="text-sm text-gray-500">3,241 total</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Search contacts..."
                    className="pl-9 pr-4 py-2 border rounded-lg text-sm w-64"
                  />
                </div>
                <button className="p-2 border rounded-lg hover:bg-gray-50">
                  <Filter size={16} />
                </button>
                <button className="btn-primary flex items-center gap-2 text-sm">
                  <Plus size={16} /> Add Contact
                </button>
                <button className="p-2 border rounded-lg hover:bg-gray-50">
                  <Download size={16} />
                </button>
                <button className="p-2 border rounded-lg hover:bg-gray-50">
                  <Upload size={16} />
                </button>
                <button className="p-2 border rounded-lg hover:bg-gray-50">
                  <Settings size={16} />
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="w-8 p-4">
                      <input type="checkbox" className="rounded" />
                    </th>
                    <th className="text-left p-4 text-sm font-medium text-gray-600">Name</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-600">Email</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-600">Phone</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-600">Tags</th>
                    <th className="text-left p-4 text-sm font-medium text-gray-600">Last Contact</th>
                    <th className="w-8 p-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {mockContacts.map((contact, i) => (
                    <tr key={i} className="border-b hover:bg-gray-50">
                      <td className="p-4">
                        <input type="checkbox" className="rounded" />
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm">
                            {contact.name.charAt(0)}
                          </div>
                          <span className="font-medium">{contact.name}</span>
                        </div>
                      </td>
                      <td className="p-4 text-sm text-gray-600">{contact.email}</td>
                      <td className="p-4 text-sm text-gray-600">{contact.phone}</td>
                      <td className="p-4">
                        <div className="flex gap-1">
                          {contact.tags.map((tag) => (
                            <span key={tag} className="px-2 py-0.5 text-xs bg-gray-100 text-gray-700 rounded-full">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="p-4 text-sm text-gray-500">{contact.lastContact}</td>
                      <td className="p-4">
                        <button className="p-1 hover:bg-gray-100 rounded">•••</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between p-4 border-t">
              <span className="text-sm text-gray-500">Showing 1-25 of 3,241</span>
              <div className="flex items-center gap-2">
                <button className="px-3 py-1 text-sm border rounded hover:bg-gray-50">Previous</button>
                <button className="px-3 py-1 text-sm border rounded bg-primary text-white">1</button>
                <button className="px-3 py-1 text-sm border rounded hover:bg-gray-50">2</button>
                <button className="px-3 py-1 text-sm border rounded hover:bg-gray-50">3</button>
                <span className="text-gray-400">...</span>
                <button className="px-3 py-1 text-sm border rounded hover:bg-gray-50">130</button>
                <button className="px-3 py-1 text-sm border rounded hover:bg-gray-50">Next</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Column Types */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Column Types</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">Text</h3>
            <p className="text-sm text-gray-600">Name, email, notes, custom fields</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">Number</h3>
            <p className="text-sm text-gray-600">Order count, revenue, score</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">Date</h3>
            <p className="text-sm text-gray-600">Created, last contact, custom dates</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">Tags</h3>
            <p className="text-sm text-gray-600">Multi-select with colors</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">Status</h3>
            <p className="text-sm text-gray-600">Single-select dropdown</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h3 className="font-medium mb-2">Assignee</h3>
            <p className="text-sm text-gray-600">Team member avatar + name</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Features</h2>
        <div className="prose max-w-none">
          <ul>
            <li><strong>Column Resize</strong> — Drag column borders to resize</li>
            <li><strong>Column Reorder</strong> — Drag headers to reorder</li>
            <li><strong>Sort</strong> — Click header to sort (asc/desc/none)</li>
            <li><strong>Filter</strong> — Complex filters per column</li>
            <li><strong>Bulk Select</strong> — Select all, select page, select range (shift-click)</li>
            <li><strong>Bulk Actions</strong> — Tag, assign, delete, export selected</li>
            <li><strong>Inline Edit</strong> — Double-click cell to edit</li>
            <li><strong>Column Visibility</strong> — Settings menu to show/hide columns</li>
            <li><strong>Saved Views</strong> — Save filter + column + sort configurations</li>
          </ul>
        </div>
      </section>

      {/* Import/Export */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Import & Export</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">Import</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• CSV with header mapping</li>
              <li>• Duplicate detection + merge options</li>
              <li>• Dry run preview before commit</li>
              <li>• Progress indicator for large files</li>
            </ul>
          </div>
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">Export</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• CSV or Excel format</li>
              <li>• Export current view or all data</li>
              <li>• Include/exclude specific columns</li>
              <li>• Background export for large datasets</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
