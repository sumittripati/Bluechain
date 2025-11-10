import { Modal } from "antd";
import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { VscChevronLeft, VscChevronRight } from "react-icons/vsc";
import styled from "styled-components";

import pdfWorker from "pdfjs-dist/build/pdf.worker.min?url";
pdfjs.GlobalWorkerOptions.workerSrc = pdfWorker;


export const StyledTermsandConditionModal = styled(Modal)`
  .react-pdf__Page {
    width: 100% !important;
    min-width: auto !important;
  }
  .react-pdf__Page__canvas {
    width: 100% !important;
  }
`;

const TermsandConditionModal = ({ isModalOpen, handleCancel, handleOk }) => {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  const handlePrevPage = () => {
    if (pageNumber > 1) {
      setPageNumber((prev) => prev - 1);
    }
  };

  const handleNextPage = () => {
    if (pageNumber < numPages) {
      setPageNumber((prev) => prev + 1);
    }
  };

  return (
    <StyledTermsandConditionModal
      footer={null}
      open={isModalOpen}
      onOk={handleOk}
      style={{ maxWidth: "650px", width: "100%" }}
      onCancel={handleCancel}
    >
      <div>
        <Document file="/terms.pdf" onLoadSuccess={onDocumentLoadSuccess}>
          <Page pageNumber={pageNumber} />
        </Document>
        <p
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <VscChevronLeft
            style={{ cursor: "pointer" }}
            onClick={handlePrevPage}
          />
          {numPages && `Page ${pageNumber} of ${numPages}`}
          <VscChevronRight
            style={{ cursor: pageNumber > 1 ? "pointer" : "not-allowed" }}
            onClick={handleNextPage}
            aria-label="Previous Page"

          />
        </p>
      </div>
    </StyledTermsandConditionModal>
  );
};

export default TermsandConditionModal;
