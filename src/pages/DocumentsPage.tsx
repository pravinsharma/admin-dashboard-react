import { 
  FileText, 
  Image as ImageIcon, 
  File, 
  MoreHorizontal, 
  Download, 
  Plus,
  UploadCloud,
  Grid,
  List as ListIcon,
  Search
} from 'lucide-react';

const files = [
  { name: 'Marketing_Strategy_2024.pdf', size: '2.4 MB', type: 'pdf', date: 'May 12, 2024', icon: FileText, color: 'text-rose-500 bg-rose-50' },
  { name: 'Product_Catalog_V2.sketch', size: '45.8 MB', type: 'sketch', date: 'May 10, 2024', icon: File, color: 'text-amber-500 bg-amber-50' },
  { name: 'Banner_Hero_Design.png', size: '5.2 MB', type: 'image', date: 'May 08, 2024', icon: ImageIcon, color: 'text-emerald-500 bg-emerald-50' },
  { name: 'User_Research_Notes.docx', size: '156 KB', type: 'doc', date: 'May 05, 2024', icon: FileText, color: 'text-blue-500 bg-blue-50' },
  { name: 'Brand_Guidelines.pdf', size: '12.5 MB', type: 'pdf', date: 'May 01, 2024', icon: FileText, color: 'text-rose-500 bg-rose-50' },
  { name: 'Dashboard_Mockup.jpg', size: '1.2 MB', type: 'image', date: 'Apr 28, 2024', icon: ImageIcon, color: 'text-emerald-500 bg-emerald-50' },
];

export const DocumentsPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Documents</h1>
          <p className="text-surface-500 text-sm">Store and manage your design assets and reports.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-white rounded-2xl text-sm font-bold shadow-lg shadow-primary-500/30 hover:bg-primary-600 transition-all">
            <Plus size={18} /> New Folder
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Main Content */}
        <div className="flex-1 space-y-6">
          <div className="bg-white p-4 rounded-[1.5rem] border border-surface-100 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md w-full">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" size={18} />
               <input 
                  type="text" 
                  placeholder="Search files..." 
                  className="w-full pl-10 pr-4 py-2 bg-surface-50 border-none rounded-xl text-sm outline-none"
               />
            </div>
            <div className="flex items-center gap-2 text-surface-400 border-l border-surface-100 pl-4">
               <button className="p-2 hover:text-primary-500 hover:bg-primary-50 rounded-lg transition-all"><Grid size={18} /></button>
               <button className="p-2 hover:text-primary-500 hover:bg-primary-50 rounded-lg transition-all"><ListIcon size={18} /></button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {files.map((file) => (
              <div key={file.name} className="bg-white p-5 rounded-[2rem] border border-surface-100 shadow-sm hover:shadow-md transition-shadow group">
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-2xl ${file.color}`}>
                    <file.icon size={24} />
                  </div>
                  <button className="p-1.5 text-surface-400 hover:text-surface-900 opacity-0 group-hover:opacity-100 transition-all">
                    <MoreHorizontal size={18} />
                  </button>
                </div>
                <h4 className="font-bold text-surface-900 text-sm truncate mb-1" title={file.name}>{file.name}</h4>
                <p className="text-xs text-surface-400 mb-4">{file.size} • {file.date}</p>
                <div className="flex items-center justify-between pt-4 border-t border-surface-50">
                   <button className="text-[10px] font-bold text-primary-500 hover:text-primary-600 transition-colors flex items-center gap-1">
                      VIEW FILE
                   </button>
                   <button className="p-1.5 text-surface-400 hover:text-primary-500 transition-colors">
                      <Download size={16} />
                   </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Space */}
        <div className="w-full md:w-80 space-y-6">
          <div className="bg-white/50 border-2 border-dashed border-surface-200 rounded-[2rem] p-8 flex flex-col items-center justify-center text-center group cursor-pointer hover:border-primary-400 transition-colors">
             <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center text-primary-500 mb-4 group-hover:scale-110 transition-transform">
                <UploadCloud size={32} />
             </div>
             <h4 className="font-bold text-surface-900 text-sm">Upload Files</h4>
             <p className="text-[11px] text-surface-400 mt-1">Drag and drop your files here or browse</p>
          </div>

          <div className="bg-white p-6 rounded-[2rem] border border-surface-100 shadow-sm">
             <h4 className="font-bold text-surface-900 text-sm mb-4">Storage Details</h4>
             <div className="space-y-4">
                <div>
                   <div className="flex justify-between text-[11px] font-bold mb-2">
                      <span className="text-surface-500 uppercase">Documents</span>
                      <span className="text-surface-900">45 GB</span>
                   </div>
                   <div className="w-full bg-surface-50 h-2 rounded-full overflow-hidden">
                      <div className="bg-primary-500 h-full" style={{ width: '75%' }}></div>
                   </div>
                </div>
                <div>
                   <div className="flex justify-between text-[11px] font-bold mb-2">
                      <span className="text-surface-500 uppercase">Images</span>
                      <span className="text-surface-900">12 GB</span>
                   </div>
                   <div className="w-full bg-surface-50 h-2 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full" style={{ width: '35%' }}></div>
                   </div>
                </div>
                <div className="pt-4 mt-6 border-t border-surface-50 text-center">
                   <button className="text-[11px] font-bold text-primary-500 hover:text-primary-600">UPGRADE STORAGE</button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
