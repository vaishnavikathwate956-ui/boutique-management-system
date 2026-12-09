
package com.boutique.boutique_management_system.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "measurements")
public class Measurement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private Long customerId;

    private String bust;
    private String waist;
    private String hip;
    private String shoulder;
    private String armhole;
    private String sleeveLength;
    private String blouseLength;
    private String kurtiLength;
    private String pantLength;
    private String inseam;

    @Column(columnDefinition = "TEXT")
    private String notes;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getCustomerId() {
        return customerId;
    }

    public void setCustomerId(Long customerId) {
        this.customerId = customerId;
    }

    public String getBust() {
        return bust;
    }

    public void setBust(String bust) {
        this.bust = bust;
    }

    public String getWaist() {
        return waist;
    }

    public void setWaist(String waist) {
        this.waist = waist;
    }

    public String getHip() {
        return hip;
    }

    public void setHip(String hip) {
        this.hip = hip;
    }

    public String getShoulder() {
        return shoulder;
    }

    public void setShoulder(String shoulder) {
        this.shoulder = shoulder;
    }

    public String getArmhole() {
        return armhole;
    }

    public void setArmhole(String armhole) {
        this.armhole = armhole;
    }

    public String getSleeveLength() {
        return sleeveLength;
    }

    public void setSleeveLength(String sleeveLength) {
        this.sleeveLength = sleeveLength;
    }

    public String getBlouseLength() {
        return blouseLength;
    }

    public void setBlouseLength(String blouseLength) {
        this.blouseLength = blouseLength;
    }

    public String getKurtiLength() {
        return kurtiLength;
    }

    public void setKurtiLength(String kurtiLength) {
        this.kurtiLength = kurtiLength;
    }

    public String getPantLength() {
        return pantLength;
    }

    public void setPantLength(String pantLength) {
        this.pantLength = pantLength;
    }

    public String getInseam() {
        return inseam;
    }

    public void setInseam(String inseam) {
        this.inseam = inseam;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }
}
