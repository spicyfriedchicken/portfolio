import React, { useState } from 'react';
import { Document, Page, pdfjs } from "react-pdf";

// Define prop types
interface PDFViewerProps {
  filePath: string;
}

// Define the type for onDocumentLoadSuccess parameter
interface LoadSuccess {
  numPages: number;
}

pdfjs.GlobalWorkerOptions.workerSrc = `/pdf.worker.js`;

const options = {
    cMapUrl: 'cmaps/',
    cMapPacked: true,
    standardFontDataUrl: 'standard_fonts/',
};

const PDFViewer: React.FC<PDFViewerProps> = ({ filePath }) => {
    const [numPages, setNumPages] = useState<number | null>(null);
    const [pageNumber, setPageNumber] = useState<number>(1);

    function onDocumentLoadSuccess({ numPages }: LoadSuccess): void {
        setNumPages(numPages);
        setPageNumber(1);
    }

    function changePage(offset: number): void {
        setPageNumber(prevPageNumber => prevPageNumber + offset);
    }

    function previousPage(): void {
        changePage(-1);
    }

    function nextPage(): void {
        changePage(1);
    }

    return (
        <div>
            <Document
                file={filePath}
                renderMode="canvas"
                onLoadSuccess={onDocumentLoadSuccess}
            >
                <Page 
                    pageNumber={pageNumber} 
                    renderTextLayer={false} 
                    renderAnnotationLayer={false}
                />

                <div className="page-controls">
                    <button
                        disabled={pageNumber <= 1}
                        onClick={() => setPageNumber(pageNumber - 1)}
                        type="button"
                        aria-label="Previous page"
                    >
                        ‹
                    </button>
                    <span>
                        {pageNumber}
                        {' '}
                        of
                        {' '}
                        {numPages}
                    </span>
                    <button
                        disabled={pageNumber >= numPages!}
                        onClick={() => setPageNumber(pageNumber + 1)}
                        type="button"
                        aria-label="Next page"
                    >
                        ›
                    </button>
                </div>
            </Document>
        </div>
    );
};

export default PDFViewer;