import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";


@Entity("Contacts")
export class ContactsEntity {
    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column({
    type: "text",
    length: 225
    })
    name: string

    @Column({
    type: "text",
    length:13
    })
    telephone: string

    @CreateDateColumn({ name: 'created_at' })
    createdAt!: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt!: Date;
    
}