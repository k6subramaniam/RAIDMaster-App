import React, { useState } from 'react';
import { useRAIDStore } from '../store/raidStore';

const Reports: React.FC = () => {
  const { items } = useRAIDStore();
  const [exportFormat, setExportFormat] = useState('pdf');

  const handleDownload = () => {
    if (exportFormat === 'csv') {
      downloadCSV();
    } else {
      downloadPDF();
    }
  };

  const downloadCSV = () => {
    const headers = ['ID', 'Type', 'Title', 'Description', 'Owner', 'Status', 'Priority', 'RAID Level', 'Created Date'];
    
    const csvContent = [
      headers.join(','),
      ...items.map(item => [
        item.id,
        item.type,
        `"${item.title}"`,
        `"${item.description}"`,
        item.owner,
        item.status,
        item.assessment.priority,
        item.assessment.raidLevel.toFixed(1),
        new Date(item.createdAt).toLocaleDateString()
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `RAID_Report_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const downloadPDF = () => {
    // Simple HTML to PDF generation
    const printWindow = window.open('', '', 'width=800,height=600');
    if (!printWindow) return;

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>RAID Report</title>
        <style>
          body { font-family: 'Inter', sans-serif; padding: 20px; background: #fff; color: #000; }
          h1 { color: #ef9248; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th, td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }
          th { background: #f5f5f5; font-weight: 600; }
          .priority-high { color: #ef4444; }
          .priority-critical { color: #9333ea; }
        </style>
      </head>
      <body>
        <h1>RAID Report</h1>
        <p>Generated: ${new Date().toLocaleString()}</p>
        <p>Total Items: ${items.length}</p>
        
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Type</th>
              <th>Title</th>
              <th>Owner</th>
              <th>Status</th>
              <th>Priority</th>
              <th>RAID Level</th>
            </tr>
          </thead>
          <tbody>
            ${items.map(item => `
              <tr>
                <td>${item.id}</td>
                <td>${item.type}</td>
                <td>${item.title}</td>
                <td>${item.owner}</td>
                <td>${item.status}</td>
                <td class="priority-${item.assessment.priority.toLowerCase()}">${item.assessment.priority}</td>
                <td>${item.assessment.raidLevel.toFixed(1)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.focus();
    
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 250);
  };

  return (
    <div className="animate-fadeIn max-w-2xl">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-background-secondary rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
              />
            </svg>
          </div>
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">Download Reports</h1>
        <p className="text-text-secondary">
          Export your RAID items to PDF or CSV for sharing and analysis.
        </p>
      </div>

      {/* Export Options Card */}
      <div className="dark-card">
        <h2 className="text-xl font-semibold text-white mb-2">Export Options</h2>
        <p className="text-text-secondary mb-6">
          Select a format and download your report.
        </p>

        {/* Format Selector */}
        <div className="mb-6">
          <div 
            className="dropdown flex items-center justify-between cursor-pointer"
            onClick={() => setExportFormat(exportFormat === 'pdf' ? 'csv' : 'pdf')}
          >
            <div className="flex items-center gap-3">
              <svg className="w-5 h-5 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
                />
              </svg>
              <span className="text-white">
                {exportFormat === 'pdf' ? 'PDF Document' : 'CSV Spreadsheet'}
              </span>
            </div>
            <svg className="w-4 h-4 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* Download Button */}
        <button 
          onClick={handleDownload}
          className="btn-primary w-full justify-center"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" 
            />
          </svg>
          <span>Download</span>
        </button>

        {/* Report Statistics */}
        <div className="mt-8 pt-6 border-t border-border">
          <h3 className="text-sm font-semibold text-text-secondary mb-4">Report Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-text-muted text-sm">Total Items</span>
              <span className="text-white font-medium">{items.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted text-sm">Critical Items</span>
              <span className="text-white font-medium">
                {items.filter(i => i.assessment.priority === 'Critical').length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted text-sm">Open Items</span>
              <span className="text-white font-medium">
                {items.filter(i => i.status === 'Open').length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted text-sm">Report Date</span>
              <span className="text-white font-medium">
                {new Date().toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;