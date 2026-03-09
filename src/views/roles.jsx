// roles.js
export const permisos = {
  admin: { n: "DIRECTOR", m: ["🏠 Inicio", "🏫 Gestión", "💰 Caja", "📊 Reportes"], g: "Asistencia Colegio", d:[{x:'L',p:'90%'},{x:'M',p:'85%'},{x:'M',p:'95%'},{x:'J',p:'80%'},{x:'V',p:'70%'}], w:{i:"👥",l:"Alumnos",n:"450"} },
  subdirector: { n: "SUBDIRECTOR", m: ["🏠 Inicio", "📅 Horarios", "👨‍🏫 Eval.", "🏆 Eventos"], g: "Rendimiento Nivel", d:[{x:'1ro',p:'70%'},{x:'2do',p:'80%'},{x:'3ro',p:'90%'},{x:'4to',p:'85%'},{x:'5to',p:'95%'}], w:{i:"👨‍🏫",l:"Docentes",n:"32"} },
  secretaria: { n: "SECRETARÍA", m: ["🏠 Inicio", "📝 Matrículas", "📩 Certificados", "💳 Pagos"], g: "Trámites Mes", d:[{x:'E',p:'90%'},{x:'F',p:'70%'},{x:'M',p:'50%'},{x:'A',p:'30%'},{x:'M',p:'20%'}], w:{i:"⌨️",l:"Pendientes",n:"15"} },
  docente: { n: "DOCENTE", m: ["🏠 Inicio", "📋 Asistencia", "✍️ Notas", "📚 Cursos"], g: "Promedio Aula", d:[{x:'A',p:'80%'},{x:'B',p:'60%'},{x:'C',p:'90%'},{x:'D',p:'75%'},{x:'E',p:'85%'}], w:{i:"📖",l:"Cursos",n:"04"} },
  auxiliar: { n: "AUXILIAR", m: ["🏠 Inicio", "🏃 Puerta", "👔 Uniformes", "📝 Disciplina"], g: "Tardanzas Semanal", d:[{x:'L',p:'10%'},{x:'M',p:'15%'},{x:'M',p:'5%'},{x:'J',p:'20%'},{x:'V',p:'30%'}], w:{i:"🏃",l:"Tardanzas",n:"12"} },
  psicologo: { n: "PSICÓLOGO", m: ["🏠 Inicio", "🧠 Casos", "📅 Citas", "📊 Informes"], g: "Casos por Tipo", d:[{x:'C',p:'80%'},{x:'A',p:'40%'},{x:'F',p:'60%'},{x:'B',p:'20%'},{x:'O',p:'50%'}], w:{i:"📋",l:"Citas",n:"08"} },
  limpieza: { n: "LIMPIEZA", m: ["🏠 Inicio", "🧹 Insumos", "🧼 Checklist", "🛠️ Daños"], g: "Limpieza Pabellón", d:[{x:'A',p:'100%'},{x:'B',p:'90%'},{x:'C',p:'80%'},{x:'D',p:'70%'},{x:'E',p:'95%'}], w:{i:"🧽",l:"Aulas Ok",n:"24"} }
};