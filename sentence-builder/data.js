/* Lesson-grounded vocabulary, HSK 1 lessons 2–3. No remote dependencies. */
const GROUPS=[
{id:'subject',zh:'主语',es:'Sujetos',color:'coral',words:[['我','wǒ','yo'],['你','nǐ','tú'],['他','tā','él'],['她','tā','ella'],['我们','wǒmen','nosotros/as'],['这','zhè','esto / esta persona'],['谁','shéi','quién'],['姐姐','jiějie','hermana mayor'],['妈妈','māma','mamá'],['老师','lǎoshī','profesor/a'],['同学','tóngxué','compañero/a'],['我的猫','wǒ de māo','mi gato']]},
{id:'verb',zh:'谓语词 · 动词',es:'Verbos',color:'blue',words:[['是','shì','ser'],['叫','jiào','llamarse'],['认识','rènshi','conocer'],['想','xiǎng','echar de menos'],['有','yǒu','tener'],['工作','gōngzuò','trabajar']]},
{id:'object',zh:'宾语词',es:'Objetos y complementos',color:'yellow',words:[['学生','xuésheng','estudiante'],['老师','lǎoshī','profesor/a'],['中文老师','Zhōngwén lǎoshī','profesor/a de chino'],['李文','Lǐ Wén','Li Wen'],['中国人','Zhōngguó rén','chino/a'],['西班牙人','Xībānyá rén','español/a'],['法国人','Fǎguó rén','francés/a'],['泰国人','Tàiguó rén','tailandés/a'],['朋友','péngyou','amigo/a'],['同学','tóngxué','compañero/a'],['女朋友','nǚpéngyou','novia'],['姐姐','jiějie','hermana mayor'],['妈妈','māma','mamá'],['工作','gōngzuò','trabajo'],['名字','míngzi','nombre'],['中文','Zhōngwén','chino (idioma)'],['谁','shéi','quién'],['哪国人','nǎ guó rén','de qué país'],['什么名字','shénme míngzi','qué nombre'],['白家月','Bái Jiāyuè','Bai Jiayue'],['陈天中','Chén Tiānzhōng','Chen Tianzhong'],['中国','Zhōngguó','China'],['法国','Fǎguó','Francia'],['西班牙','Xībānyá','España'],['泰国','Tàiguó','Tailandia'],['人','rén','persona'],['猫','māo','gato']]},
{id:'adjective',zh:'形容词',es:'Adjetivos',color:'green',words:[['高兴','gāoxìng','contento/a'],['忙','máng','ocupado/a'],['好','hǎo','bien / bueno/a'],['漂亮','piàoliang','guapo/a'],['对','duì','correcto']]}
];
const HELPERS=[['不','bù','no'],['没','méi','negación de 有'],['很','hěn','descripción / muy'],['也','yě','también'],['还','hái','todavía'],['太','tài','demasiado'],['的','de','posesión'],['吗','ma','pregunta sí / no'],['了','le','cierre de expresión']];
const CHALLENGES=[
{es:'Me llamo Li Wen.',zh:'我叫李文',parts:['我','叫','李文'],hint:'主语＋叫＋名字。 Sujeto + 叫 + nombre.'},
{es:'Soy estudiante.',zh:'我是学生',parts:['我','是','学生'],hint:'主语＋是＋身份。 Sujeto + 是 + identidad.'},
{es:'Ella es profesora de chino.',zh:'她是中文老师',parts:['她','是','中文老师'],hint:'用“是”介绍身份。 Usa 是 para presentar a alguien.'},
{es:'No soy francés/a.',zh:'我不是法国人',parts:['我','不','是','法国人'],hint:'“不”放在“是”前面。 不 va antes de 是.'},
{es:'Lo conozco.',zh:'我认识他',parts:['我','认识','他'],hint:'我＋认识＋他。 Sujeto + verbo + persona.'},
{es:'No la conozco.',zh:'我不认识她',parts:['我','不','认识','她'],hint:'不＋认识。 La negación va delante del verbo.'},
{es:'Estoy contento/a.',zh:'我很高兴',parts:['我','很','高兴'],hint:'主语＋很＋形容词，不用“是”。 Sin 是 antes del adjetivo.'},
{es:'Yo también estoy contento/a.',zh:'我也很高兴',parts:['我','也','很','高兴'],hint:'“也”放在“很”前面。 也 + 很 + adjetivo.'},
{es:'Estamos ocupados/as.',zh:'我们很忙',parts:['我们','很','忙'],hint:'“我们”表示 nosotros/as。 很＋忙。'},
{es:'Mi hermana mayor es profesora.',zh:'我的姐姐是老师',alternatives:['我姐姐是老师'],parts:['我','的','姐姐','是','老师'],hint:'我＋的＋姐姐，是完整的主语。 我的姐姐 = mi hermana mayor.'},
{es:'Esta persona es mi amigo/a.',zh:'这是我的朋友',parts:['这','是','我','的','朋友'],hint:'这＋是＋我的朋友。 的 expresa posesión.'},
{es:'¿La conoces?',zh:'你认识她吗',parts:['你','认识','她','吗'],hint:'“吗”放在整句话最后。 吗 va al final.'},
{es:'¿Cómo te llamas?',zh:'你叫什么名字',parts:['你','叫','什么名字'],hint:'“什么名字”已经表示疑问，不加“吗”。 No añadas 吗.'},
{es:'¿De qué país es él?',zh:'他是哪国人',parts:['他','是','哪国人'],hint:'他＋是＋哪国人。不加“吗”。'},
{es:'¿Quién es esta persona?',zh:'这是谁',parts:['这','是','谁'],hint:'这＋是＋谁。不加“吗”。'},
{es:'¿Tienes una hermana mayor?',zh:'你有姐姐吗',parts:['你','有','姐姐','吗'],hint:'主语＋有＋宾语＋吗。 Sujeto + 有 + objeto + 吗.'},
{es:'Te echamos de menos.',zh:'我们想你了',parts:['我们','想','你','了'],hint:'我们＋想＋你＋了。 想 = echar de menos.'},
{es:'¿Sigues ocupado/a?',zh:'你还忙吗',parts:['你','还','忙','吗'],hint:'“还”表示 todavía；“吗”在最后。'},
{es:'Tu nombre es bonito.',zh:'你的名字很好',parts:['你','的','名字','很','好'],hint:'你的名字是主语，后面用“很好”。'},
{es:'Él está demasiado ocupado.',zh:'他太忙了',parts:['他','太','忙','了'],hint:'主语＋太＋形容词＋了。 太…了 es una pareja.'},
{es:'Ella es mi novia.',zh:'她是我的女朋友',parts:['她','是','我','的','女朋友'],hint:'我的女朋友 = mi novia。'},
{es:'Soy español/a.',zh:'我是西班牙人',parts:['我','是','西班牙人'],hint:'主语＋是＋国籍。 Sujeto + 是 + nacionalidad.'},
{es:'¿Eres su profesor/a de chino? (de él)',zh:'你是他的中文老师吗',alternatives:['你是他中文老师吗'],parts:['你','是','他','的','中文老师','吗'],hint:'他的中文老师是一个完整的词组；“吗”在最后。'},
{es:'No tengo trabajo.',zh:'我没有工作',alternatives:['我没工作'],parts:['我','没','有','工作'],hint:'“有”的否定是“没有”，不用“不有”。'}
];
if(typeof module!=='undefined')module.exports={GROUPS,HELPERS,CHALLENGES};
