// src/components/education.js
import React from 'react';
import TwoColumns from 'components/twoColumns';
import SectionHeading from 'components/sectionHeading';

export default function Education() {
  return (
    <TwoColumns
      wide
      leftColumn={<SectionHeading>Education</SectionHeading>}
      rightColumn={
        <ul>
          <li>
            <strong>MSc Bioinformatics & Systems Biology</strong>,  
            University of Amsterdam (Sept. 2023 – July 2025) | GPA: 7.9/10
            <br />
            <u>Thesis:</u> Developing a Python pipeline to computationally explore the boundaries of feasible TCR space.
            <br />
            <u>Relevant coursework:</u> 
            <ul>
              <li>Scientific Machine Learning (9.0)</li>
              <li>Data Mining Techniques (8.5)</li>
              <li>Image Processing & Quantitative Data Analysis (8.5)</li>
              <li>Structural Bioinformatics</li>
              <li>Algorithms in Sequence Analysis</li>
              <li>Biosystems Data Analysis</li>
            </ul>
          </li>
          <br />
          <li>
            <strong>BSc Biomedical Engineering</strong>,  
            Pázmány Péter Catholic University (Sept. 2019 – Feb. 2023) | GPA: 4.11/5
            <br />
            <u>Thesis:</u> Investigating dendritic heterogeneity of hippocampal CA3 pyramidal cells using Python, SQL, and computational analysis.
            <br />
            <u>Relevant coursework:</u> 
            <ul>
              <li><strong>Mathematics:</strong> Linear Algebra I & II, Mathematical Analysis I & II, Probability & Statistics, Discrete Mathematics I & II, Game Theory & Network Applications</li>
              <li><strong>Computer Science / Engineering:</strong> Programming I & II, Database Management, Digital Systems & Computer Architectures, Physics of Information Technology & Bionics I–II, Computerised Systems Biology</li>
              <li><strong>Biomedical / Life Sciences:</strong> Molecular Biology, Biochemistry, Biomedical Imaging, Drug Research & Development, Neurobiology, Bioinformatics</li>
            </ul>
          </li>
        </ul>
      }
    />
  );
}
