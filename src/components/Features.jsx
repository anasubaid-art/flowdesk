import boardIcon from '../assets/icons/board.svg';
import chartIcon from '../assets/icons/chart-line.svg';
import checklistIcon from '../assets/icons/checklist.svg';
import searchIcon from '../assets/icons/search.svg';
import userIcon from '../assets/icons/user.svg';
import moonIcon from '../assets/icons/moon.svg';

const features = [
    {
        icon: boardIcon,
        title: 'Kanban boards',
        description: 'Drag tasks between columns and see the status of every pieceof work.',
    },
    {
        icon: chartIcon,
        title: 'Project tracking',
        description: 'Follow progress, due dates and owners for every project.',
    },
    {
        icon: checklistIcon,
        title: 'Task details',
        description: 'Checklists, comments and assignees in one clear view.',
    },
    {
        icon: searchIcon,
        title: 'Quick search',
        description: 'Press Crtl + K to find any task or project in seconds.',
    },
    {
        icon: userIcon,
        title: 'Team roles',
        description: 'Give each person the right access: Owner, Admin, Member or Viewer.',
    },
    {
        icon: moonIcon,
        title: 'Light and dark',
        description: 'Work in the theme you like. FlowDesk remembers your choice.',
    },
];

export default function Features() {
    return (
        <section className='features'>
            <div className='features--inner'>
                <div className='features--heading'>
                    <h2>Everything your team needs to move work forward</h2>
                    <p>Six tools in one worksapce. No add-ons.</p>
                </div>
                <div className='features--grid'>
                    {features.map((feature) => (
                        <article className='features--card' key={feature.title}>
                            <div className='features--icon'>
                                <img src={feature.icon} alt=''/>
                            </div>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}