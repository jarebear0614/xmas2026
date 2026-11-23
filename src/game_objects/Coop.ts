import { GameObjects } from "phaser";
import { BaseScene } from "../scenes/BaseScene";
import { BasePanel } from "./BasePanel";
import { CURRENT_YEAR } from "../util/const";

export class Coop extends BasePanel 
{
    text1: GameObjects.Text;
    text2: GameObjects.Text;
    text3: GameObjects.Text;
    text4: GameObjects.Text;
    text5: GameObjects.Text;

    background: GameObjects.Image;
    andrew: GameObjects.Sprite;

    constructor(scene: BaseScene, x: number, y: number)
    {
        super(scene, x, y);   
    }

    create(currentDate: Date) : BasePanel
    {
        super.create(currentDate);


        this.background = this.scene.add.image(this.x, this.y, 'CoopBackground').setOrigin(0, 0);
        this.andrew = this.scene.add.sprite(this.x, this.y, 'Andrew', 0).setOrigin(0, 0);

        this.addObject(this.background, 0, 0);
        this.addObject(this.andrew, this.scene.getGameWidth() * 0.35, this.scene.getGameHeight() * 0.80);

        this.scene.anims.create({
            key: 'Andrew_Anim',
            frames: this.scene.anims.generateFrameNumbers('Andrew', {start: 0, end: 1}),
            frameRate: 3,
            repeat: -1
        });

        this.andrew.play('Andrew_Anim');

        this.text1 = this.createNumberedText('4', currentDate, new Date(CURRENT_YEAR, 11, 4), '#AAAAAA', '#FFFFFF');
        this.text2 = this.createNumberedText('9', currentDate, new Date(CURRENT_YEAR, 11, 9), '#AAAAAA', '#FFFFFF');
        this.text3 = this.createNumberedText('14', currentDate, new Date(CURRENT_YEAR, 11, 14), '#AAAAAA', '#FFFFFF');
        this.text4 = this.createNumberedText('19', currentDate, new Date(CURRENT_YEAR, 11, 19), '#AAAAAA', '#FFFFFF');
        this.text5 = this.createNumberedText('24', currentDate, new Date(CURRENT_YEAR, 11, 24), '#AAAAAA', '#FFFFFF');

        let xOffsetText1 = (this.scene.getGameWidth() * 0.45) - (this.text1.displayWidth / 2);
        let yOffsetText1 = (this.scene.getGameHeight() * 0.90) - (this.text1.displayHeight / 2);

        this.text1.setPosition(this.x + xOffsetText1, this.y + yOffsetText1);
        this.addObject(this.text1, xOffsetText1, yOffsetText1);

        let xOffsetText2 = (this.scene.getGameWidth() * 0.08) - (this.text2.displayWidth / 2);
        let yOffsetText2 = (this.scene.getGameHeight() * 0.03) - (this.text2.displayHeight / 2);

        this.text2.setPosition(this.x + xOffsetText2, this.y + yOffsetText2);
        this.addObject(this.text2, xOffsetText2, yOffsetText2);

        let xOffsetText3 = (this.scene.getGameWidth() * 0.55) - (this.text3.displayWidth / 2);
        let yOffsetText3 = (this.scene.getGameHeight() * 0.30) - (this.text3.displayHeight / 2);

        this.text3.setPosition(this.x + xOffsetText3, this.y + yOffsetText3);
        this.addObject(this.text3, xOffsetText3, yOffsetText3);

        let xOffsetText4 = (this.scene.getGameWidth() * 0.85) - (this.text4.displayWidth / 2);
        let yOffsetText4 = (this.scene.getGameHeight() * 0.83) - (this.text4.displayHeight / 2);

        this.text4.setPosition(this.x + xOffsetText4, this.y + yOffsetText4);
        this.addObject(this.text4, xOffsetText4, yOffsetText4);

        let xOffsetText5 = (this.scene.getGameWidth() * 0.50) - (this.text5.displayWidth / 2);
        let yOffsetText5 = (this.scene.getGameHeight() * 0.50) - (this.text5.displayHeight / 2);

        this.text5.setPosition(this.x + xOffsetText5, this.y + yOffsetText5);
        this.addObject(this.text5, xOffsetText5, yOffsetText5);

        this.addInteractable(this.scene.add.zone(this.x + xOffsetText1, this.y + yOffsetText1, this.text1.displayWidth,this.text1.displayHeight).setName(`12/4/${CURRENT_YEAR}`).setOrigin(0, 0).setInteractive({useHandCursor: true}).setScrollFactor(0), xOffsetText1, yOffsetText1);
        this.addInteractable(this.scene.add.zone(this.x + xOffsetText2, this.y + yOffsetText2, this.text2.displayWidth,this.text2.displayHeight).setName(`12/9/${CURRENT_YEAR}`).setOrigin(0, 0).setInteractive({useHandCursor: true}).setScrollFactor(0), xOffsetText2, yOffsetText2);
        this.addInteractable(this.scene.add.zone(this.x + xOffsetText3, this.y + yOffsetText3, this.text3.displayWidth,this.text3.displayHeight).setName(`12/14/${CURRENT_YEAR}`).setOrigin(0, 0).setInteractive({useHandCursor: true}).setScrollFactor(0), xOffsetText3, yOffsetText3);
        this.addInteractable(this.scene.add.zone(this.x + xOffsetText4, this.y + yOffsetText4, this.text4.displayWidth,this.text4.displayHeight).setName(`12/19/${CURRENT_YEAR}`).setOrigin(0, 0).setInteractive({useHandCursor: true}).setScrollFactor(0), xOffsetText4, yOffsetText4);
        this.addInteractable(this.scene.add.zone(this.x + xOffsetText5, this.y + yOffsetText5, this.text5.displayWidth,this.text5.displayHeight).setName(`12/24/${CURRENT_YEAR}`).setOrigin(0, 0).setInteractive({useHandCursor: true}).setScrollFactor(0), xOffsetText5, yOffsetText5);

        return this;
    }

    click(date: string, fn: (affirmation: string) => void): void 
    {
        super.click(date, fn);
    }
}