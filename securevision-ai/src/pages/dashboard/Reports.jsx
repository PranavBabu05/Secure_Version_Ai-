import { motion } from 'framer-motion';
import { FileText, Download, Clock } from 'lucide-react';
import { reports } from '../../data/notificationData';
import { formatDate } from '../../utils/helpers';

const Reports = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-text-gray text-sm">{reports.length} reports available</p>
        <button className="btn-primary !py-2 !px-4 text-sm flex items-center gap-2">
          <FileText size={16} /> Generate Report
        </button>
      </div>

      <div className="grid gap-4">
        {reports.map((report, i) => (
          <motion.div
            key={report.id}
            className="glass-card !p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ scale: 1.01 }}
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-primary/20">
                <FileText size={20} className="text-primary" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-text-white">{report.title}</h4>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-text-gray">{report.type}</span>
                  <span className="flex items-center gap-1 text-xs text-text-gray">
                    <Clock size={12} /> {formatDate(report.date)}
                  </span>
                  <span className="text-xs text-text-gray">{report.size}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                report.status === 'Completed' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'
              }`}>
                {report.status}
              </span>
              {report.status === 'Completed' && (
                <button className="p-2 rounded-lg hover:bg-white/10 text-text-gray hover:text-primary transition-colors">
                  <Download size={18} />
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Reports;
