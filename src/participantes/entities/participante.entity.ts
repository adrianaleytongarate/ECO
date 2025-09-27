import {Entity, PrimaryGeneratedColumn, column }
@Entity()
export class Participante {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombreEquipo: string;

  @Column()
  departamento: string;

  @Column()
  provincia: string;

  @Column()
  municipio: string;

  @Column()
  ci: string;

  @Column()
  nombreCompleto: string;

  @Column({ type: 'date' })
  fechaNacimiento: Date;

  @Column({ default: 'Participante' })
  rol: 'Participante' | 'Tutor';

  @ManyToOne(() => Equipo, equipo => equipo.participantes, { nullable: true })
  equipo: Equipo;

  @Column({ default: 0 })
  puntos: number;
}

