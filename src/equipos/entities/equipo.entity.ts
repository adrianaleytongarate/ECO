@Entity()
export class Equipo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  color: 'Rojo' | 'Azul';

  @OneToMany(() => Participante, p => p.equipo)
  participantes: Participante[];
}
