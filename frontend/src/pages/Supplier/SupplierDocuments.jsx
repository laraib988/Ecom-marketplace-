import React, { useState, useEffect } from 'react';
import { Upload, FileText, CheckCircle, XCircle, Clock, AlertCircle, Download, Eye, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/card';
import { Button } from '@/ui/Button';
import { Badge } from '@/ui/badge';
import { Progress } from '@/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/ui/dialog';
import { Alert, AlertDescription } from '@/ui/alert';
import SupplierLayout from '@/components/SupplierLayout';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';

const SupplierDocuments = () => {
  const { user } = useAuth();
  const [documents, setDocuments] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState(null);

  // Required documents for supplier verification
  const requiredDocuments = [
    {
      id: 'cnic',
      name: 'CNIC / National ID',
      description: 'Copy of your Computerized National Identity Card',
      required: true,
      maxSize: '5MB',
      formats: ['PDF', 'JPG', 'PNG']
    },
    {
      id: 'business_license',
      name: 'Business License',
      description: 'Valid business registration certificate',
      required: true,
      maxSize: '5MB',
      formats: ['PDF', 'JPG', 'PNG']
    },
    {
      id: 'tax_certificate',
      name: 'Tax Certificate',
      description: 'NTN Certificate or Tax Registration',
      required: true,
      maxSize: '5MB',
      formats: ['PDF', 'JPG', 'PNG']
    },
    {
      id: 'bank_statement',
      name: 'Bank Statement',
      description: 'Recent 3 months bank statement',
      required: false,
      maxSize: '10MB',
      formats: ['PDF']
    },
    {
      id: 'address_proof',
      name: 'Address Proof',
      description: 'Utility bill or rental agreement',
      required: false,
      maxSize: '5MB',
      formats: ['PDF', 'JPG', 'PNG']
    }
  ];

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = () => {
    const savedDocuments = localStorage.getItem('supplierDocuments');
    if (savedDocuments) {
      setDocuments(JSON.parse(savedDocuments));
    } else {
      // Initialize with empty documents
      const initialDocuments = requiredDocuments.map(doc => ({
        ...doc,
        status: 'pending',
        file: null,
        uploadedAt: null,
        reviewedAt: null,
        comments: null
      }));
      setDocuments(initialDocuments);
      localStorage.setItem('supplierDocuments', JSON.stringify(initialDocuments));
    }
  };

  const handleFileUpload = async (documentId, file) => {
    if (!file) return;

    // Validate file size
    const doc = requiredDocuments.find(d => d.id === documentId);
    const maxSize = doc.maxSize === '5MB' ? 5 * 1024 * 1024 : 10 * 1024 * 1024;

    if (file.size > maxSize) {
      toast.error(`File size exceeds ${doc.maxSize} limit`);
      return;
    }

    // Validate file format
    const allowedFormats = doc.formats.map(format => format.toLowerCase());
    const fileExtension = file.name.split('.').pop().toLowerCase();

    if (!allowedFormats.includes(fileExtension)) {
      toast.error(`Invalid file format. Allowed: ${doc.formats.join(', ')}`);
      return;
    }

    setUploading(true);

    try {
      // Simulate file upload (in real app, this would be an API call)
      await new Promise(resolve => setTimeout(resolve, 2000));

      const updatedDocuments = documents.map(doc =>
        doc.id === documentId
          ? {
              ...doc,
              status: 'submitted',
              file: {
                name: file.name,
                size: file.size,
                type: file.type,
                url: URL.createObjectURL(file) // In real app, this would be the uploaded file URL
              },
              uploadedAt: new Date().toISOString()
            }
          : doc
      );

      setDocuments(updatedDocuments);
      localStorage.setItem('supplierDocuments', JSON.stringify(updatedDocuments));
      toast.success('Document uploaded successfully!');
    } catch (error) {
      toast.error('Failed to upload document');
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteDocument = (documentId) => {
    const updatedDocuments = documents.map(doc =>
      doc.id === documentId
        ? {
            ...doc,
            status: 'pending',
            file: null,
            uploadedAt: null
          }
        : doc
    );

    setDocuments(updatedDocuments);
    localStorage.setItem('supplierDocuments', JSON.stringify(updatedDocuments));
    toast.success('Document removed');
  };

  const getDocumentStatus = (status) => {
    switch (status) {
      case 'pending':
        return { color: 'bg-gray-100 text-gray-800', icon: Clock, text: 'Not Submitted' };
      case 'submitted':
        return { color: 'bg-blue-100 text-blue-800', icon: Clock, text: 'Under Review' };
      case 'approved':
        return { color: 'bg-green-100 text-green-800', icon: CheckCircle, text: 'Approved' };
      case 'rejected':
        return { color: 'bg-red-100 text-red-800', icon: XCircle, text: 'Rejected' };
      default:
        return { color: 'bg-gray-100 text-gray-800', icon: Clock, text: 'Unknown' };
    }
  };

  const getOverallStatus = () => {
    const requiredDocs = documents.filter(doc => doc.required);
    const approvedRequired = requiredDocs.filter(doc => doc.status === 'approved').length;
    const totalRequired = requiredDocs.length;

    if (approvedRequired === totalRequired) {
      return { status: 'verified', message: 'All required documents approved. You can now list products!' };
    } else if (requiredDocs.some(doc => doc.status === 'rejected')) {
      return { status: 'rejected', message: 'Some documents were rejected. Please resubmit.' };
    } else if (requiredDocs.some(doc => doc.status === 'submitted')) {
      return { status: 'reviewing', message: 'Documents under review. Please wait for approval.' };
    } else {
      return { status: 'pending', message: 'Please submit all required documents to start selling.' };
    }
  };

  const overallStatus = getOverallStatus();

  return (
    <SupplierLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Document Verification</h1>
            <p className="text-gray-600">Submit your business documents for verification</p>
          </div>
        </div>

        {/* Overall Status Alert */}
        <Alert className={`${
          overallStatus.status === 'verified' ? 'border-green-200 bg-green-50' :
          overallStatus.status === 'rejected' ? 'border-red-200 bg-red-50' :
          overallStatus.status === 'reviewing' ? 'border-blue-200 bg-blue-50' :
          'border-yellow-200 bg-yellow-50'
        }`}>
          <AlertCircle className={`h-4 w-4 ${
            overallStatus.status === 'verified' ? 'text-green-600' :
            overallStatus.status === 'rejected' ? 'text-red-600' :
            overallStatus.status === 'reviewing' ? 'text-blue-600' :
            'text-yellow-600'
          }`} />
          <AlertDescription className="font-medium">
            {overallStatus.message}
          </AlertDescription>
        </Alert>

        {/* Verification Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Verification Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Required Documents Submitted</span>
                <span>
                  {documents.filter(doc => doc.required && doc.status !== 'pending').length} / {documents.filter(doc => doc.required).length}
                </span>
              </div>
              <Progress
                value={(documents.filter(doc => doc.required && doc.status !== 'pending').length / documents.filter(doc => doc.required).length) * 100}
                className="h-2"
              />
            </div>
          </CardContent>
        </Card>

        {/* Documents List */}
        <div className="grid gap-6">
          {documents.map((document) => {
            const statusInfo = getDocumentStatus(document.status);
            const StatusIcon = statusInfo.icon;

            return (
              <Card key={document.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <FileText className="w-5 h-5 text-gray-500" />
                        <h3 className="font-semibold text-lg">{document.name}</h3>
                        {document.required && (
                          <Badge variant="destructive" className="text-xs">Required</Badge>
                        )}
                      </div>

                      <p className="text-gray-600 mb-3">{document.description}</p>

                      <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                        <span>Max Size: {document.maxSize}</span>
                        <span>Formats: {document.formats.join(', ')}</span>
                      </div>

                      {document.file && (
                        <div className="flex items-center gap-2 mb-3 p-3 bg-gray-50 rounded-lg">
                          <FileText className="w-4 h-4 text-gray-500" />
                          <span className="text-sm font-medium">{document.file.name}</span>
                          <span className="text-xs text-gray-500">
                            ({(document.file.size / 1024 / 1024).toFixed(2)} MB)
                          </span>
                          <div className="ml-auto flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => window.open(document.file.url, '_blank')}
                            >
                              <Eye className="w-4 h-4 mr-1" />
                              View
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-red-600 hover:text-red-700"
                              onClick={() => handleDeleteDocument(document.id)}
                            >
                              <Trash2 className="w-4 h-4 mr-1" />
                              Remove
                            </Button>
                          </div>
                        </div>
                      )}

                      {document.status === 'rejected' && document.comments && (
                        <Alert className="border-red-200 bg-red-50 mb-3">
                          <AlertCircle className="h-4 w-4 text-red-600" />
                          <AlertDescription className="text-red-800">
                            <strong>Rejection Reason:</strong> {document.comments}
                          </AlertDescription>
                        </Alert>
                      )}

                      <div className="flex items-center gap-2">
                        <Badge className={statusInfo.color}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {statusInfo.text}
                        </Badge>
                        {document.uploadedAt && (
                          <span className="text-xs text-gray-500">
                            Uploaded: {new Date(document.uploadedAt).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="ml-6">
                      {!document.file ? (
                        <div className="relative">
                          <input
                            type="file"
                            accept={document.formats.map(format => `.${format.toLowerCase()}`).join(',')}
                            onChange={(e) => handleFileUpload(document.id, e.target.files[0])}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            disabled={uploading}
                          />
                          <Button variant="outline" disabled={uploading}>
                            <Upload className="w-4 h-4 mr-2" />
                            {uploading ? 'Uploading...' : 'Upload'}
                          </Button>
                        </div>
                      ) : (
                        <Button
                          variant="outline"
                          onClick={() => document.querySelector(`input[type="file"][accept*="${document.formats[0].toLowerCase()}"]`).click()}
                          disabled={uploading}
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Replace
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Help Section */}
        <Card>
          <CardHeader>
            <CardTitle>Need Help?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Document Requirements:</h4>
                <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                  <li>All documents must be clear and legible</li>
                  <li>CNIC must show complete information</li>
                  <li>Business license must be valid and current</li>
                  <li>Tax certificate should be from current fiscal year</li>
                  <li>Bank statements should be from last 3 months</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Processing Time:</h4>
                <p className="text-sm text-gray-600">
                  Document verification typically takes 2-3 business days. You'll receive an email notification once your documents are reviewed.
                </p>
              </div>

              <div className="flex gap-4">
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Download Guidelines
                </Button>
                <Button variant="outline">
                  Contact Support
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </SupplierLayout>
  );
};

export default SupplierDocuments;
