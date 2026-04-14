const ProjectCard = ({ project }) => {
  return (
    <div className="group rounded-3xl bg-slate-900/70 border border-white/10 overflow-hidden hover:border-emerald-400 transition-all">
      <img src={project.image || '/images/project-1.jpg'} alt={project.title} className="w-full h-64 object-cover group-hover:scale-105 transition-transform" />
      <div className="p-8">
        <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
        <p className="text-slate-400 mb-4">{project.description}</p>
        <div className="flex gap-2 mb-4">
          {project.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 bg-slate-800 rounded-full text-sm">{tag}</span>
          ))}
        </div>
        <a href={project.link} className="text-emerald-400 font-semibold hover:underline">View Project →</a>
      </div>
    </div>
  );
};

export default ProjectCard;

