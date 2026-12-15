// English first, Chinese second. Add a news item at the top of the news array.
window.PROFILE = {
  email: 'yuanli-ece@pku.edu.cn',
  scholar: 'https://scholar.google.com/citations?user=-5juAR0AAAAJ&hl=en',
  github: 'https://github.com/PKU-YuanGroup',
  orcid: 'https://orcid.org/0000-0002-2120-5588',
  dblp: 'https://dblp.org/pid/98/4583-7.html',
  ai: 'https://ai4s.pkusz.edu.cn/info/1145/1258.htm',
  ece: 'https://www.ece.pku.edu.cn/info/1046/2678.htm',
  intro: [
    'I hold appointments in the School of AI for Science and the School of Electronic and Computer Engineering at Peking University Shenzhen Graduate School. I lead the Yuan Group, where we study multimodal learning, video generation and AI for molecular science.',
    '我在北京大学深圳研究生院科学智能学院和信息工程学院任教，带领课题组研究多模态学习、视觉生成与理解，以及人工智能在分子科学中的应用。'
  ],
  bio: [
    'I received my Ph.D. from the National University of Singapore and my B.E. from the University of Science and Technology of China. During my Ph.D., I was a visiting researcher at Harvard University.',
    '我本科毕业于中国科学技术大学，在新加坡国立大学获得博士学位。博士期间曾赴哈佛大学访学。'
  ],
  projects: [
    {id:'sora', image:'open-sora', name:'Open-Sora Plan',
     alt:['Cover illustration of a hot-air balloon over mountains','雪山上空的热气球，项目封面插画'],
     summary:['An open-source toolkit for generating video from text and images.','从文本和图像生成视频的开源模型与训练工具。'],
     detail:['What does it take to train a video generator from scratch? We release the data preparation tools, model weights and training code together. Our later work explores how to keep motion coherent over longer clips and reduce the cost of generating each frame.','从零开始训练一个视频生成模型需要什么？我们开放了数据处理工具、模型权重和训练代码。后续工作进一步研究如何在更长的视频中保持运动连贯，同时降低每帧的生成成本。'],
     related:['long','ospnext','view']},
    {id:'llava', image:'video-llava', name:'Video-LLaVA',
     alt:['Cover illustration of a llama with sunglasses and headphones','戴着墨镜和耳机的羊驼，项目封面插画'],
     summary:['One vision-language model for conversations about both images and videos.','用一个视觉语言模型理解图像与视频，回答关于画面内容的问题。'],
     detail:['A photograph shows an instant. A video adds motion and sequence. Video-LLaVA aligns both kinds of visual input before projecting them into a language model, so the same model can reason about a single frame or an unfolding event.','照片记录一个瞬间，视频则包含动作和时序。Video-LLaVA 在映射到语言模型之前，先把图像与视频的特征对齐，让同一个模型既能看懂一张图，也能理解一段事件。'],
     related:['bind','cot','wise']},
    {id:'hme', image:'hme', name:'Molecular AI',
     alt:['Concept illustration of a ball-and-stick molecular structure','分子球棍模型概念插画'],
     summary:['Connecting molecular structures, spectra and natural language for chemical discovery.','将分子结构、光谱与自然语言联系起来，辅助化学研究。'],
     detail:['Chemists describe a molecule through its atoms, its three-dimensional shape and its properties. Our heterogeneous molecular encoder combines these views so a model can connect a structure with a written description. We also study how to infer structures from experimental spectra.','化学家可以用原子组成、三维构型和性质来描述同一个分子。我们用异构分子编码器融合这些信息，将分子结构与文字描述对应起来，并研究如何从实验光谱反推分子结构。'],
     related:['spec','ecd']}
  ],
  news: [
    ['2026-11','Our real-time long video generation model, Helios, was accepted by IEEE TPAMI.','实时长视频生成模型 Helios 获 IEEE TPAMI 录用。','https://github.com/PKU-YuanGroup/Helios'],
    ['2026-10','I began leading a National Science and Technology Major Project on AI for peptide drug discovery.','我牵头的国家科技重大专项项目正式启动，研究如何用人工智能辅助多肽候选药物发现。','https://ai4s.pkusz.edu.cn/info/1006/1476.htm'],
    ['2026-09','MIT Technology Review named me one of its Innovators Under 35 Asia Pacific.','入选《麻省理工科技评论》亚太区“35 岁以下科技创新 35 人”（先锋者）。','https://www.innovatorsunder35.com/the-list/li-yuan/'],
    ['2026-08','My Ph.D. student Peng Jin received Peking University’s Outstanding Doctoral Dissertation Award.','我的博士生金鹏的论文《面向大模型的稀疏激活方法研究》获评北京大学优秀博士学位论文。','https://www.ece.pku.edu.cn/info/1007/3202.htm'],
    ['2026-07','Our work on connecting molecular structure and language appeared in Nature Communications.','我们关于分子结构与语言联合建模的研究发表于 Nature Communications。','https://www.nature.com/articles/s41467-026-74666-w'],
    ['2026-05','Our benchmark for evaluating world knowledge in text-to-image models, WISE, was accepted at ICML.','我们提出的文生图模型世界知识评测基准 WISE 获 ICML 录用。','https://github.com/PKU-YuanGroup/WISE'],
    ['2025-01','Our work on predicting chiral molecular spectra appeared in Nature Computational Science.','我们关于手性分子光谱预测的研究发表于 Nature Computational Science。','https://www.nature.com/articles/s43588-024-00757-7'],
    ['2023-05','I was named to Forbes 30 Under 30 Asia in Healthcare & Science.','入选福布斯亚洲 30 Under 30 医疗健康与科学榜单。','https://english.pkusz.edu.cn/info/1032/2015.htm']
  ]
};
