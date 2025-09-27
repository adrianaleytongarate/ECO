@Entity()
export class Ronda {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  pista: number;

  @ManyToOne(() => Equipo)
  equipoRojo: Equipo;

  @ManyToOne(() => Equipo)
  equipoAzul: Equipo;

  @Column({ default: 0 })
  puntosRojo: number;

  @Column({ default: 0 })
  puntosAzul: number;

  @Column({ default: 'pendiente' })
  estado: 'pendiente' | 'en_curso' | 'finalizada';
}
