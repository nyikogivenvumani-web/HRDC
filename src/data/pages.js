// Inner-page content from hrdcsa.org.za.
// Headings are copied from the live site. Every `body: null` is TODO-CONTENT:
// paste the exact text from the screenshots. `body` can be a string or an array of paragraphs.
// Add `list: ['...', '...']` to a section for bullet points.

const LIVE = 'https://hrdcsa.org.za'

export const aboutUs = {
  title: 'About Us',
  parent: 'About us',
  source: `${LIVE}/about-us/`,
  sections: [
    {
      heading: 'About us',
      body: "The Human Resource Development Council of South Africa (HRDC) is a national, multi-stakeholder advisory body chaired by the Deputy President of the Republic of South Africa. It is managed by the Ministry of Higher Education and Training. The HRDC was established in March 2010 to facilitate conditions that promote the optimal participation of all stakeholders in the planning, stewardship, monitoring and evaluation of HRD activities in the country. Membership is based on a five-year term and is constituted by a number of Government Ministers, senior business leaders, representatives from organised labour and academia as well as civil society who serve on the HRD Council. One of the Council’s key responsibilities is to build the human resource development base required to ensure a prosperous and inclusive South African society and economy, focusing on the development of strategy. Council creates a platform where social partners can engage to find ways to address bottlenecks in the development of human resources and skills in South Africa. In essence, it must ensure that all relevant policies, programmes, projects, interventions and strategies are streamlined and optimised to support overall government objectives rather than merely sectoral imperatives.",
    },
    // Heading only on the live page (no text under it).
    { heading: 'Structure of the HRDC' },
    {
      heading: 'The Plenary',
      level: 3,
      body: 'Plenary is chaired by the Deputy President of the Republic of South Africa, with two deputy chairpersons. The first deputy chairperson is appointed by the Deputy President at the inaugural meeting of the Plenary of Council. He/She automatically will also chair the Executive Committee (EXCO). The second deputy chairperson is selected through a process whereby Council members submit names to the Secretariat for consideration by the Deputy President within 30 days of the inaugural meeting of the Plenary of Council. The Deputy President announces the appointment of the second deputy chair at the plenary meeting of the Council following its inaugural meeting. Government, civil society sectors, organised business, professional bodies, higher education institutions, research communities, co-opted members and organised labour are represented in the HRDC.',
    },
    {
      heading: 'The Champions',
      level: 3,
      body: [
        'Champions are respected people from any constituency of HRD Council who have influence, with social standing and have the ability to create buy in for the work of HRD Council. The Champions can also be members of HRD Council. Champions are nominated by HRD Council in line with their field of expertise to become champions of individual strategic objectives of the HRD Strategy.',
        'The Champion should understand the work area and be able to explain the challenges and how they will be addressed. The Champion are a link between HRD Council, Standing Committees and external stakeholders relevant to their work area and represent the interest of their specific priority area in Council',
        'The Champions sit in all meetings of Council and EXCO',
      ],
    },
    {
      heading: 'The Executive Committee (EXCO)',
      level: 3,
      body: 'The EXCO: The EXCO includes the chairperson (who is the first deputy chairperson of the Council) and 11 other members nominated by the Council. The primary function of EXCO is to oversee and monitor the execution of Council decisions. The EXCO reports to and is directly accountable to the Plenary. The EXCO includes Champions, who are members of Council and will act as a link between Council, Standing Committees and external stakeholders relevant to their work area. The EXCO could also include champions who are respected people from any constituency of Council who have influence, with social standing and have the ability to create buy in to the work of Council. The EXCO also includes a full-time coordinator and scribe from the Secretariat.',
    },
    {
      heading: 'The Standing Committees (SCs)',
      level: 3,
      body: [
        'Standing Committees (SCs): SCs are committees established by Council based on current priorities as set out in the strategy or when identified blockages emerge then the Council will establish a SC. The SCs are accountable to the EXCO and therefore, the members are recommended to Council by the EXCO. Their composition depends on the nature and scope of the work that the EXCO and/or the Secretariat task them to undertake.',
        'The SCs include at least a chairperson (who may not be a member of Council); a champion who is nominated by Council and is a Council member, a coordinator who may or may not be a member of Council but must be employed by the government department/entity that is most relevant to the work of the SC and members who are senior representatives from the various constituencies and have the right skills. The EXCO ratifies the work of the SCs before being tabled at Council for endorsement. The timeframes for implementation of the SCs work are defined and determined by Council.',
        'The SCs can assist and support the Secretariat in research, communications and monitoring and evaluation role. The SCs provide expert advice and carry out the decisions of Council on education, training and skills development; research, monitoring and surveillance of job/labour market trends; communications; and any other area as directed by the EXCO through the Secretariat or vice versa. In terms of its role, the SCs, among other things, provide advice and strategic support to the EXCO and develop work-plans for implementation of their briefs which specify short and medium term outputs. To do this, they conduct necessary research and investigations relating to the priority area of Council and make recommendations to the EXCO regarding the implementation of human resource development on key issues identified by members of the SC and/or as directed by the EXCO. SCs require the buy-in and commitment from relevant stakeholders and alignment with relevant lead departmental plans and should focus on addressing any delays which cannot be resolved by the lead department on its own.',
      ],
    },
    {
      heading: 'Human Resource Development Provincial Coordination Forum (HRDPCF)',
      level: 3,
      body: 'Established In July 2011, the Provincial Coordinating Forum aims to ensure the coordination, alignment and integration of the human resource development principles with the Provincial Growth and Development Plans (PGDP). The main area of focus is on human resource and skills development and Local Economic Development Plans. This forum has encouraged provinces to form their own HRD Provincial Councils in the Premiers offices to tackle their unique challenges. Stipulations of the Human Resource Development Strategy ensure quarterly progress reports of urgent provincial HRD goals. These reports serve as valuable information for gaining broader insight and understanding into human resource and skills development across South Africa.',
    },
    {
      heading: 'PROVINCIAL HUMAN RESOURCE DEVELOPMENT COUNCILS (PHRDCs)',
      level: 3,
      body: 'PHRDCs: The HRDC’s formal relationships with provincial Human Resource Development Councils shall be decided by the Plenary in consultation with these Councils.',
    },
    {
      heading: 'The Secretariat',
      level: 3,
      body: 'Carries out its strategic, technical, administrative and logistical functions as directed by the Plenary. It provides strategic, technical, administrative and logistic support to the Council and its structures. It assumes responsibility for, among other aspects, management of the multi-sectoral response to human resource development matters and of the allocated funds to fulfil HRDC’s functions in terms of the multi-sectoral HRD implementation plan.',
    },
  ],
}

export const whoWeAre = {
  title: 'Who we are',
  parent: 'About us',
  source: `${LIVE}/who-we-are/`,
  // This page has its own layout (src/pages/WhoWeAre.jsx), so its content is grouped by block.
  // Headings are split into [plain, highlighted] words, as on the live site ("OUR MISSION").
  intro:
    'The HRDC was established in March 2010 with the goal to improve the foundation of human resources in South Africa by focusing on economic and social demands as well as skills development.',
  mission: {
    heading: ['Our', 'Mission'],
    items: [
      'Advise the government on the HRD Strategy and its priorities',
      'Identify blockages, provide solution to unblock them and monitor implementation thereof',
      'Coordinate the efforts of government departments and social partners in the implementation of the HRD Strategy',
      'Monitor and report on the implementation of the HRD Strategy',
      'Evaluate the impact of the HRD Strategy against agreed indicators',
    ],
  },
  vision: {
    heading: ['Our', 'Vision'],
    text: 'Partnering to innovatively develop SA’s human potential',
  },
  aims: {
    heading: ['Our', 'Aims'],
    text: [
      'To develop institutional synergies for an integrated Human Resource Development Strategy of South Africa (HRDSA) which will stimulate a culture of training and lifelong learning at individual, organisational and national levels of employability.',
      'To increase productivity and the human resource development needed to successfully transform South Africa into a knowledge economy.',
    ],
  },
  objectives: {
    heading: ['Our', 'Objectives'],
    image: '/images/pages/who-we-are-objectives.jpg',
    items: [
      { title: 'REDUCE', text: 'To urgently and substantively reduce the scourges of poverty, inequality and unemployment in South Africa;' },
      { title: 'IMPROVE', text: 'To promote justice and social cohesion through improved equity in the provision and outcomes of education and skills development programmes; and' },
      { title: 'INCREASE', text: 'To substantively improve national economic growth and development through the improved competitiveness of the South African economy.' },
    ],
  },
  history: {
    // The live page's source reads "OUr Founding History"; it displays in capitals there.
    heading: ['Our Founding', 'History'],
    sections: [
      {
        heading: 'JIPSA 2006 - 2010',
        body: [
          'In March 2006, the South African government decided to establish a short-term skills intervention initiative within the office of the Deputy President. The rationale for this decision was that the government recognised that education and skills development is key to driving socio-economic growth in order to substantially reduce poverty, inequality and unemployment.',
          'The government recognised that while long-term improvement in HRD takes time, an urgent need existed to address priority skills areas immediately, grow the economy and improve labour absorption. The government also pointed out that, in order to be successful, this would require a collaborative effort on behalf of government and all its social partners.',
          'In support of the above a Joint Initiative on Priority Skills Acquisition (JIPSA) was established under the leadership of the then Deputy President as a high-level task team to accelerate human resources and skills development in priority skills areas to support the national growth initiative. JIPSA did not duplicate existing structures but rather set priorities, identified and resolved systems blockages and constraints, and monitored and reported on progress. It also sought to align the training and skills development efforts of the public and private sectors without undermining the development and implementation of longer-term HRD strategies.',
          'The distinguishing feature of JIPSA was that it represented a specific joint venture by government, business and labour to make a critical difference to skills provision over the short and medium terms, in direct response to identified skills needs in the economy and to promote labour absorption. JIPSA focused the attention of key government departments and bodies – such as the SETAs and public education and training providers – on the achievement of core national objectives. It called upon business leadership to ensure that the private sector played an active and energetic role in the provision of priority skills, and it called upon organised labour to throw its weight behind a shared priority skills agenda.',
          'JIPSA, in short, was a joint initiative of government, business and labour to fast-track the provision of priority skills required to support accelerated and shared growth in South Africa. JIPSA did not duplicate the roles of existing government departments, statutory bodies and institutions, but sought to establish mutually agreed priorities, improve communication and the flow of information between the relevant bodies, identify and address problems and bottlenecks, and monitor and report on progress against agreed targets.',
          'JIPSA also provided information and practical experience that informed the establishment of the Human Resource Development Council of South Africa in March 2010, which is a much longer-term strategy that aims to meet the country’s social and economic development needs.',
          {
            before: 'For access to the research reports developed by JIPSA ',
            link: 'click here',
            after: ':',
            href: `${LIVE}/services/growing-priority-skills-in-south-africa-final-report-on-jipsa/`, // TODO-CONTENT: confirm link target
          },
        ],
      },
      {
        heading: 'HRDC 2010',
        body: [
          'The Human Resource Development Council (HRDC) was established in March 2010, under the leadership and stewardship of the Deputy President, and with the Minister of Higher Education and Training is responsible for the management of the strategy. The HRDC was to be the primary institution for HRD coordination among government, organised business, organised labour, community representatives, professional bodies, research and academic representatives and other relevant stakeholders.',
          'In addition, at least the following government ministers will be members of the Council: Basic Education, Trade and Industry, Labour, Science and Technology, Public Service and Administration, Economic Development, Performance Monitoring and Evaluation, National Planning Commission, Home Affairs and Co-operative and Traditional Affairs. A Technical Working Group (TWG), which mirrored members of Council was established to report directly to Council. Its role was to advice Council on strategic matters relating to HRD matters and to execute the decisions of Council. It was chaired by one of the Deputy Chairpersons of Council, as appointed by the Deputy President in consultation with the Minister of Higher Education and Training. The TWG would, establish Technical Task Teams to enlist expertise needed to execute the decisions of Council as and when necessary.',
          'The composition of the Technical Task Teams was guided by the identified task/project to be undertaken. The Department of Higher Education and Training will provide the necessary strategic, management, administrative, technical and logistical support through an HRD Support Unit and Secretariat.',
          'An HRD Secretariat was established with requisite capacity to implement the day to day activities arising from the stewardship, coordination, management and implementation of the HRDSA. The secretariat consisted of senior officials of the Presidency (one of whom chaired the Secretariat), Department of Higher Education and Training (as an alternate chair when required), the chairperson of the HRDC Technical Working Group and one additional member nominated by the Technical Working Group of the HRDC. The overarching recommendation for achieving integrated planning within government was to ensure that the HRD planning mechanisms were aligned to the existing architecture for government-wide planning, namely the National Planning Commission in the Presidency. This would ensure that the HRDSA was fully responsive to government’s strategic priorities. At the same time, it would ensure that HRD planning was able to benefit from the institutional mechanisms, policy frameworks and practices that constitute the thrust of government planning.',
          'Integration extended beyond government to effectively marshal the current and potential contribution to HRD that originated from outside the public sector. This included working together with the Department of Economic Development, leads the process of articulation and integration of various policies to ensure coherence as these relate to the industrial policy and the IPAP; and (b) the creation of a single and comprehensive process for labour market analysis and the modelling of skills supply and demand for all sectors.',
        ],
      },
      {
        heading: 'HRDC 2010 – 2015',
        body: [
          'The Human Resource Development Council of South Africa (HRDC) was the primary institution for HRD coordination among government, organised business, organised labour, community representatives, professional bodies, research and academic representatives and other relevant stakeholders. The HRDC developed the Human Resource Development Strategy for South Africa (HRDSA) 2010-2030 within its first year of operation. This strategy',
          {
            list: [
              'Recognised both the demand- and supply-side HRD issues;',
              'Acknowledged that HRD spans several domains, from the foundations of early childhood development right through to labour market entry;',
              'Recognised systemic challenges as impediments to successful HRD policy implementation;',
              'Located HRD in the broader development context and takes into account the challenges posed by developmental issues such as poverty, inequality, high unemployment levels, lack of social cohesion, etc.',
            ],
          },
          'This HRD policy framework was grounded on broad‐based and opportunity‐specific HRD strategies and policies that were synchronised with South Africa’s economic development needs. It focused on the elements of HRD that significantly and positively impacted on South Africa’s economic performance such as (i) educational attainment, (ii) skills development, (iii) science and innovation, and (iv) labour market/employment policies. Consequently, this HRD Strategy needed to be situated within the realities of increasing competition and the spread of global production systems, and the need to attain equity and reduce poverty and inequality.',
          'The overarching recommendation for achieving integrated planning within government was to ensure that the HRD planning mechanisms were aligned to the existing architecture for government-wide planning, namely the National Planning Commission in the Presidency. This would ensure that the HRDSA was fully responsive to government’s strategic priorities. At the same time, it would ensure that HRD planning was able to benefit from the institutional mechanisms, policy frameworks and practices that constitute the thrust of government planning. Integration needed to extend beyond government to effectively marshal the current and potential contribution to HRD that originated from outside the public sector. This included working together with the Department of Economic Development, which leads the process of articulation and integration of various policies to ensure coherence as these relate to the industrial policy and the IPAP; and (b) the creation of a single and comprehensive process for labour market analysis and the modelling of skills supply and demand for all sectors.',
          'The HRDC therefore covered the mandate of JIPSA and went further to ensure long term and sustainable HRD initiatives that straddled all sector development and growth. The five year period of HRDSA implementation and monitoring and evaluation led to the 2015 review of the HRDSA and the governance structures for its implementation. The Revised HRD Strategy Towards 2030 is the result of the review together with the revised governance structures of the HRD Council.',
        ],
      },
    ],
  },
}

export const governance = {
  title: 'Governance Structure',
  parent: 'About us',
  source: `${LIVE}/governance-structure-5/`,
  // This page has its own layout (src/pages/Governance.jsx). Members are in src/data/council.js.
  intro: {
    heading: ['Governance', 'Structure'],
    body: [
      'Plenary is chaired by the Deputy President of the Republic of South Africa, with two deputy chairpersons (from organised labour and organised business respectively). The chair of the Executive Committee (EXCO) serves as the first deputy chairperson and is appointed by the Deputy President at the inaugural meeting of the Plenary of Council.',
      'The second deputy chairperson is selected through a process whereby Council members submit names to the Secretariat for consideration by the Deputy President within 30 days of the inaugural meeting of the Plenary of Council. The Deputy President announces the appointment of the second deputy chair at the plenary meeting of the Council following its inaugural meeting.',
      'Government, civil society sectors, organised business, professional bodies, higher education institutions, research communities, co-opted members and organised labour are represented in the HRDC.',
    ],
  },
  tiers: {
    label: 'The HRDC',
    heading: 'Comprises of the below tiers',
    items: [
      'The Plenary',
      'The Executive Committee (EXCO)',
      'The Standing Committee (SCs)',
      'HRD Provincial Coordinating Forum (HRDPCF); and',
      'The Secretariat',
    ],
    note: 'The HRDC’s formal relationships with Provincial Human Resource Development Councils shall be decided by the Plenary in consultation with such councils.',
  },
  council: {
    heading: ['The', 'Council'],
    label: 'Council Members',
  },
  exco: {
    heading: 'THE EXECUTIVE COMMITTEE OF COUNCIL (EXCO)',
    body: 'The EXCO: The EXCO includes the chairperson (who is the first deputy chairperson of the Council) and 11 other members nominated by the Council. The primary function of EXCO is to oversee and monitor the execution of Council decisions. The EXCO reports to and is directly accountable to the Plenary. The EXCO includes Champions, who are members of Council and will act as a link between Council, Standing Committees and external stakeholders relevant to their work area. The EXCO could also include champions who are respected people from any constituency of Council who have influence, with social standing and have the ability to create buy in to the work of Council. The EXCO also includes a full-time coordinator and scribe from the Secretariat.',
  },
  forum: {
    heading: 'PROVINSIAL COORDINATING FORUM', // spelled this way on the live site; ask the client whether to correct it
    body: 'Established In July 2011, the Provincial Coordinating Forum aims to ensure the coordination, alignment and integration of the human resource development principles with the Provincial Growth and Development Plans (PGDP). The main area of focus is on human resource and skills development and Local Economic Development Plans. This forum has encouraged provinces to form their own HRD Provincial Councils in the Premiers offices to tackle their unique challenges. Stipulations of the Human Resource Development Strategy ensure quarterly progress reports of urgent provincial HRD goals. These reports serve as valuable information for gaining broader insight and understanding into human resource and skills development across South Africa.',
  },
}

export const secretariat = {
  title: 'The Secretariat',
  parent: 'About us',
  source: `${LIVE}/secretariat/`,
  // This page has its own layout (src/pages/Secretariat.jsx). Text copied from the live page's HTML.
  intro: ["The Secretariat is managed by the Minister of Higher Education and Training and is accountable to the Council.", "The Secretariat provides strategic, technical, administrative and logistical support to Council, the Chairpersons and the Deputy Chairperson of the HRD Council. The Secretariat is responsible for conducting primary research and developing briefing notes or summaries before an issue is taken to the Standing committee. It also develops a reporting structure for the Standing Committee reports to enable a standard format for reporting to Council. It facilitates the implementation of the overall HRDC mandate and assumes responsibility for the following:", {"list": ["Managing the multi-sectoral response to human resource development matters;", "Managing allocated funds designated to fulfillment of its functions in terms of the multi-sectoral HRD implementation plan;", "Facilitating sectoral coordination;", "Ensuring preparation of annual situational analysis and progress reports of the national HRD agenda;", "Attending all meetings of the Council as well as of the EXCO in a non-voting capacity and serving as secretary of these meetings;", "Informing government, civil society members, organised business, organised labour, professional bodies and other stakeholders of their appointment to the various committees in writing; and", "Ensuring that a major review, based on systematic evaluation studies and impact assessments of the implementation of the HRD Strategy is undertaken every five years."]}, "The Secretariat keeps members of the various committee of Council informed of any developments that may be of relevance to the various sectors and or committees of the HRDC. It coordinates all logistics, meetings and any other arrangements related to the work of the council.", "As a central coordinating body – the engine of the HRDC – it is responsible for developing monitoring and evaluation guidelines, reporting guidelines, and terms of reference for five-year term reviews. It provides technical support to the research, monitoring and evaluation functions of the EXCO and SCs, as and when required. It is also required to report to Plenary and the EXCO on the implementation of its mandate at least twice a year.."],
  structure: { heading: "Structure", body: "The Secretariat is the driving force behind the Human Resources Development Council of South Africa. The Secretariat oversees all day-to-day activities, goals and priorities as well as overseeing the Standing Committees and ensuring that the HRDSA’s five strategic objectives are met. The Secretariat Structure is comprised of the Head of Secretariat, Director, 3 Programme Managers, and related Assistant Directors namely:", programmes: [
    { title: "Administration, Coordination and Communication", text: "To manage the administrative and logistical support to Council, EXCO and Secretariat as well as key stakeholders. To market and communicate the HRD Strategy and work of Council and to manage all communications related to Council and the Secretariat" },
    { title: "Planning, Monitoring, Evaluation and Reporting", text: "To develop the monitoring and evaluation framework for the implementation of the HRD Strategy and report progress thereof to Council and the EXCO." },
    { title: "Policy, Research and Information Systems and Special Projects", text: "To inform and drive research for the Secretariat and analyse all policies as well as to coordinate and drive the implementation of any initiatives identified by Council" },
  ] },
  function: { heading: "Function", units: [
    { title: "The Policy, Research and Information Systems and Special Projects Programme", text: "The main function of the research Unit in the Secretariat is to coordinate, identify, participate and conduct research on human resource development in South Africa. The main task of the HRD Council is to identify critical skills shortages in the South African economy and to address these through education, skills training and further required interventions where necessary." },
    { title: "The Administration,Coordination and Communications Programme", text: "The Communications Unit of the HRDC builds advocacy for the councils and manages all marketing and communications such as press releases and public statements. All public relations related to human resource development in South Africa is coordinated via this unit." },
    { title: "The Monitoring and Evaluation Programme", text: "The Monitoring and Evaluation Unit ensures that the purpose of the HRD Council is implemented through stringent monitoring and progress reporting. All evaluations and reviews are undertaken through this unit." },
  ] },
  staffHeading: 'Management & Staff',
  extendedHeading: 'Extended HRDC Secretariat Staff',
}

export const strategy = {
  title: 'The Strategy',
  parent: 'The Strategy',
  source: `${LIVE}/the-strategy/`,
  // This page has its own layout (src/pages/Strategy.jsx). Text copied from the live page's HTML.
  intro: [
    'Addressing skills deficits in the economy and implementing intervention plans to develop human resources is essential to developing the South African economy and ensure higher rates of employment.',
    'The need for a robust HRD strategy is still as prevalent in South Africa today as it was at the beginning of our democracy in 1994 and current challenges facing human resource influence our policy framework.',
    'A prevalent inefficiency of “bottlenecks and logjams in the skills pipeline” which affect our goals around human resource development. Our framework is founded on broad-based and opportunity-specific HRD strategies that are aligned with South Africa’s present economic needs.',
  ],
  economic: {
    label: 'Elements that positively impact our country’s',
    heading: 'Economic Performance',
    elements: ['Educational attainment', 'Skills development', 'Science and innovation', 'Labour market / employment policies'],
    body: [
      'Our strategy has been aligned with increasing competition and the expansion of global production systems, as well as addressing equity and reducing poverty and inequality throughout South Africa.',
      'Our priority is to accelerate development to match supply and demand for skilled workforce, and therefore our approach is diverse and includes both high and intermediate skill development. Our demand strategy aligns with a large-scale employment growth supported through skills training at lower levels.',
      'We aim to impact all institutions, policies and processes both within and outside of governmental systems, including public and private entities and NGOs.',
    ],
  },
  departments: {
    heading: 'Key Government Line Departments',
    intro:
      'The HRDC has an obligation, as part of its mandate of monitoring the implementation of the HRD Strategy by key line departments and implementing agencies. In a similar way the following government line departments are obligated within the HRD Strategy to implement and report progress on specific commitments and strategic goals of the HRD Strategy:',
    items: [
      {
        name: 'Department of Basic Education (DBE)',
        body: [
          {
            parts: [
              'Department of Basic Education is responsible for the implementation of commitment 3 of the ',
              { link: 'HRD Strategy 2010-2030', href: `${LIVE}/wp-content/uploads/HRDC-Strategy-Document.pdf` },
              ' which deals with ensuring delivery of quality basic education in the country as well as increasing access and improving the quality and quantity of matric results. The DBE is also responsible for delivering on Strategic Goal 1 and Programme 1 of the ',
              { link: 'Revised HRD Strategy Towards 2030', href: `${LIVE}/wp-content/uploads/2018/02/HRD-Strategy-Towards-2030-web.pdf` },
              ' which deals with the strengthening of STEM disciplines as well as Language and life skills',
            ],
          },
        ],
        website: { label: 'www.dbe.gov.za', href: 'http://www.dbe.gov.za' },
      },
      {
        name: 'Department of Science and Technology (DST)',
        body: 'Department of Science and Technology is responsible for the implementation of commitment 6 of the HRD Strategy which deals with the improvement of the country’s science, technology and innovation capability as well as ensuring enough national research capacity. It is also responsible for delivering on Strategic Goal 3 and Programme 3 of the Revised HRDSA Towards 2030 which deals with research and technological outcomes.',
        website: { label: 'www.dst.gov.za', href: 'http://www.dst.gov.za/' },
      },
      {
        name: 'Department of Public Service and Administration (DPSA)',
        body: [
          {
            parts: [
              'Department of Public Service and Administration is responsible for the implementation of Commitment 7 which accounts for the capacitation of all public servants in order to ensure effective service delivery. It also has to deliver on strategic goal 5 and programme 5 of the Revised HRD Strategy towards 2030, which deals with a developmental/capable state. The DPSA is also responsible for implementation and monitoring of the ',
              // TODO-CONTENT: this old palama.gov.za link probably no longer works; ask the client for a current one.
              { link: 'Public Service Human Resource Development Strategy.', href: 'http://www.palama.gov.za/MediaLib/Downloads/Home/Downloads2/FINALHRDSTRATEGY.pdf' },
            ],
          },
        ],
        website: { label: 'www.dpsa.gov.za', href: 'http://www.dpsa.gov.za/' },
      },
      {
        name: 'Department of Higher Education and Training (DHET)',
        body: 'The Department of Higher Education and Training is responsible for all post schooling education and training in the country and for the implementation of 75% of the HRD Strategy commitments (commitments 1, 2, 4, 5, 6 & 8) as well as strategic goals 2, 3 and 4 and programmes 2, 3 and 4 of the revised strategy towards 2030 which deal with access and quality of post school education and training, higher education & training and Production of skilled people for the economy. The Department of Higher Education and Training also manages the HRDC Secretariat through the office of the responsible Minister.',
        website: { label: 'www.dhet.gov.za', href: 'http://www.dhet.gov.za/' },
      },
    ],
  },
  forum: {
    heading: 'Provincial Coordinating Forum',
    body: [
      'The HRD Provincial Coordinating Forum was established in July 2011 to ensure coordination, alignment, integration, communication, collaboration, implementation and reporting of HRD imperatives with the Provincial Growth and Development Plans (PGDP) focusing on human resource and skills development as well as Local Economic Development Plans.',
      'It encouraged provinces to form their own HRD Provincial Councils in the Premiers’ offices in view of the fact that all provinces have their own unique human resource imperatives in addition to the shared HRD issues. Since the establishment of the Provincial Coordinating Forum, the HRD Secretariat has been working with the provinces to understand the needs and challenges they face and to ensure that they have a clear understanding of their role within the broader HRD agenda of the country. In accordance with the stipulations of the Human Resource Development Strategy of ensuring quarterly reporting on the progress of provincial implementation of the HRD Strategy and provincial HRD imperatives.',
      'The HRD Council recognises that each province has unique issues and challenges relating to implementation of HRD imperatives and encourages individual provinces to include in their HRD reports successes and challenges relating to local key economic drivers and related skills requirements.',
      'Reporting by the provinces does not focus only on the work of Government and Provincial Department imperatives but takes into account HRD issues by the local industry, organised labour and other key social partners’ perspectives and made a permanent part of reporting. Thus the HRDC obtains a holistic picture of HRD initiatives within provinces, which also includes the role of all social partners. Provinces are encouraged to find innovative ways of collecting information from social partners and preparing reports for the HRDC that will provide a broader understanding of human resource and skills development for the whole province.',
    ],
    highlight:
      'From September 2018, the HRDC took the decision to invite chairpersons (Premiers) of provincial councils to sit in council meetings and represent the interests of their province.',
  },
}

export const strategyDocument = {
  title: 'Strategy Document',
  parent: 'The Strategy',
  source: `${LIVE}/strategy-document/`,
  // This page has its own layout (src/pages/StrategyDocument.jsx). Text copied from the live page's HTML.
  // The documents themselves are in src/data/lists.js (strategyDocuments).
  intro:
    'In South Africa our development agenda remains the central focus of public policy and forms the basis of collective endeavour in all spheres of our society. For the most part, intractable and urgent challenges remain.',
  challenges: {
    heading: 'These Include',
    items: ['Poverty', 'Inequality', 'Threats to social cohesion', 'On-going demographic inequities (race, gender, age, class and geographic)', 'The impact of globalisation'],
  },
  newStrategy: {
    heading: 'This new strategy therefore',
    // Item headings are lower-case on the live page ("systematic challenges"); they are shown as small capitals labels here.
    items: [
      { title: 'Supply & Demand', text: 'Recognises both the demand – and supply –side with regards to HRD issues' },
      { title: 'HRD spans several domains', text: 'Acknowledges that HRD spans several domains, from the foundations of early childhood development right through to labour market entry' },
      { title: 'systematic challenges', text: 'Recognises systematic challenges as impediments to successful HRD policy implementation' },
      { title: 'broader development', text: 'Locates HRD in the broader development context and takes into account the challenges posed by development issues such as poverty, inequality, high unemployment levels, lack of social cohesion, etc' },
    ],
  },
  body: [
    'There are certain areas of priority economic growth that require us to overcome the skills shortage which are constraining growth and investment over the short term. But effective and credible HRD cannot depend entirely on short –term measures. The focus of this strategy is therefore equally on medium term and long-term perspectives. The HRDSA is therefore explicitly designed to respond to the imperatives of urgency and sustainability.',
    'One important aim of the HRDSA is to provide a overarching and coordinated framework for the multitude of skills development activities in the country and, in so doing, to render them more purposeful and to improve their impact on the skills challenges in the country. It is hoped that this strategy will promote the skills development agenda that will take us into the next two decades of development for the country.',
  ],
  quote: 'HRD represents a key lever for accelerating economic growth and development in South Africa.',
  closing: [
    'The responsibilities of government arising from this strategy are significant. However, the strategy is not solely related to the responsibilities of government. It is a call to all social partners, stakeholders and agents that have a role to play in HRD: workers, employers, the non-governmental sector, educators, learners, parents, individuals and the community.',
  ],
  callToAction: 'It is a call to create a better life for all South Africans',
}

export const priorityAreas = {
  title: 'Priority Areas',
  parent: 'Priority Areas',
  source: `${LIVE}/priority-areas/`,
  // This page has its own layout (src/pages/PriorityAreas.jsx). Text copied from the live page's HTML.
  plan: {
    heading: 'Implementation Plan',
    body: 'Towards the end of 2010, the HRD Council approved a Five-Point Implementation Plan based on the eight commitments of the Human Resource Development Strategy of South Africa (HRDS).',
  },
  pipeline: {
    label: 'The objective is to remove bottlenecks in the',
    heading: 'Skills Pipeline',
    // On the live page each title runs on into its text ("Strengthening and Support" / "of Further Education ...").
    items: [
      { title: 'Strengthening and Support', text: 'of Further Education and Training (FET) Colleges to increase access' },
      { title: 'Intermediate Skills', text: 'Production of intermediate skills (artisans in particular) and professionals' },
      { title: 'Academics', text: 'Production of academics and stronger partnerships between industry and higher education and training institutions in research and development' },
      { title: 'Worker Education' },
      { title: 'Foundational Learning' },
    ],
  },
  taskTeams: {
    label: 'Originating from the five-point plan, Council established the following',
    heading: 'Technical Task Teams',
    items: [
      { title: 'Further Education and Training', text: '(FET) Colleges Technical Task Team (TTT)' },
      { title: 'Production of Academics', text: 'and Stronger Partnerships Between Industry and Higher Education and Training Institutions' },
      { title: 'Artisan and Technician Development' },
      { title: 'Production of Professionals' },
      { title: 'Worker Education' },
      { title: 'Foundational Learning' },
    ],
  },
  needs: {
    heading: 'Needs identified by Council',
    intro:
      'The following Technical Task Teams were established as a result of the specific needs identified by Council. They also addressed crosscutting issues across the whole human resource development value chain:',
    items: ['Entrepreneurship and Education', 'Alignment of the HRDSA with the New Growth Path (NGP)', 'Skills System Review'],
    outro: 'Technical Task Teams were created to reflect the nature of the HRDC’s social partnership and comprised of experts across the social partner spectrum.',
  },
  breakdown: {
    heading: 'Breakdown of Implementation Plan',
    // Full titles from each area page (the live cards cut some off, e.g. "Production of Academics and St").
    // These pages are not rebuilt yet, so they link to the live site.
    items: [
      { title: 'Foundational Learning', href: `${LIVE}/area/foundational-learning/` },
      { title: 'Further Education and Training', href: `${LIVE}/area/further-education-and-training/` },
      { title: 'Production of Academics and Stronger Industry Education Partnerships', href: `${LIVE}/area/further-education-and-training-2/` },
      { title: 'Production of Professionals', href: `${LIVE}/area/production-of-professionals/` },
      { title: 'Worker Education', href: `${LIVE}/area/worker-education/` },
      { title: 'Alignment of the HRDS with the NGP', href: `${LIVE}/area/alignment-of-the-hrds-with-the-ngp/` },
      { title: 'Artisan and Technical Development', href: `${LIVE}/area/artisan-and-technical-development/` },
      { title: 'Enabling Entrepreneurship', href: `${LIVE}/area/enabling-entrepreneurship/` },
      { title: 'Skills System Review', href: `${LIVE}/area/foundational-learning-2/` },
    ],
  },
}
