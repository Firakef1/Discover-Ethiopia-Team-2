import { team } from './data/team'

// Owner: Student 1 (Layout, Home & About)
// TODO: project intro + a grid of team member cards (build a TeamMemberCard in ./components).
export default function AboutPage() {
  return (
    <section style={{ padding: '4rem 1rem' }}>
      <h1>About us</h1>
      <ul>
        {team.map((member) => (
          <li key={member.github}>
            {member.name}: {member.role}
          </li>
        ))}
      </ul>
    </section>
  )
}
